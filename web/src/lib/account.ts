// My WebHub: everything the site keeps for a signed-in customer (Milestone 5).
//
// There are two "stores" with the same functions, so the pages don't care which
// one they talk to:
//
//   liveStore  Supabase Auth and the webhub_ tables in NickBot-1.0
//              (supabase/migrations/0003_accounts.sql).
//   demoStore  a pretend account kept only in this browser. It lets anyone look
//              around My WebHub on a preview without signing in or touching the
//              database. It is never offered on the live site.
//
// Browsing apps and sending a first enquiry never need an account.

"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { getBrowserSupabase } from "./supabase/browser";
import type { AccessStatusRow, Database } from "./supabase/types";

export type AccessStatus = AccessStatusRow;

export type Profile = {
  displayName: string; // what My WebHub calls them; empty means "use the start of their email"
  calmMotion: boolean; // keep animations off wherever they sign in
  productNews: boolean; // agreed to product news emails (separate from everything else)
};

export type AppNotification = {
  id: string;
  title: string;
  body: string | null;
  link: string | null; // an address on this site
  read: boolean;
  createdAt: string;
};

/** A form the customer sent with their verified email (Milestone 7). No message text, only where it stands. */
export type CustomerRequest = {
  reference: string;
  kind: "beta" | "project" | "support";
  appSlug: string | null;
  subject: string | null;
  state: string; // pending, approved, declined, new, in_progress, replied, closed
  createdAt: string;
};

export type Dashboard = {
  email: string;
  profile: Profile;
  saved: string[]; // app slugs, like "boreallis"
  alerts: string[]; // app slugs with release alerts on
  access: { slug: string; status: AccessStatus }[]; // set by the studio
  notifications: AppNotification[]; // newest first
  requests: CustomerRequest[]; // newest first
};

export type AccountStore = {
  kind: "live" | "demo";
  /** The signed-in email, or null when nobody is signed in. */
  currentEmail(): Promise<string | null>;
  /** Calls back whenever someone signs in or out. Returns a function that stops listening. */
  onChange(callback: () => void): () => void;
  /** Emails a one-time sign-in link. New addresses get an account when they first use it. */
  sendSignInLink(email: string): Promise<void>;
  signOut(): Promise<void>;
  load(): Promise<Dashboard>;
  saveProfile(profile: Profile): Promise<void>;
  setSaved(slug: string, on: boolean): Promise<void>;
  setAlert(slug: string, on: boolean): Promise<void>;
  markRead(id: string): Promise<void>;
};

/** Shown when sign-in works but the 0003 tables haven't been added to Supabase yet. */
export class AccountNotReadyError extends Error {
  constructor() {
    super("My WebHub's tables aren't set up in Supabase yet.");
  }
}

// --- Which store to use --------------------------------------------------------

const DEMO_FLAG = "webhub-demo-account-on";
const DEMO_DATA = "webhub-demo-account";
export const CHANGE_EVENT = "webhub-account-change";

/**
 * The sample account is only for previews and local work, never for
 * www.webhubapps.com. Vercel sets NEXT_PUBLIC_VERCEL_ENV to "preview" on
 * branch previews; on a computer, `npm run dev` counts too.
 */
export const demoAllowed =
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
  process.env.NODE_ENV === "development" ||
  !process.env.NEXT_PUBLIC_SUPABASE_URL;

export function getAccountStore(): AccountStore | null {
  if (typeof window === "undefined") return null;
  if (demoAllowed && localStorage.getItem(DEMO_FLAG) === "yes") return demoStore;
  const supabase = getBrowserSupabase();
  return supabase ? liveStore(supabase) : null;
}

/** Starts the sample account (previews only). */
export function startDemo() {
  if (!demoAllowed) return;
  localStorage.setItem(DEMO_FLAG, "yes");
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// --- The live store: Supabase -------------------------------------------------

// Postgres and Supabase codes that mean "this table doesn't exist yet".
function isMissingTable(error: { code?: string } | null) {
  return !!error && (error.code === "42P01" || error.code === "PGRST205");
}

function liveStore(supabase: SupabaseClient<Database>): AccountStore {
  async function userId() {
    const { data } = await supabase.auth.getSession();
    const id = data.session?.user.id;
    if (!id) throw new Error("Please sign in again.");
    return id;
  }

  // Turn a Supabase error into a plain one; missing tables get their own message.
  function check(error: { code?: string; message: string } | null) {
    if (isMissingTable(error)) throw new AccountNotReadyError();
    if (error) throw new Error(error.message);
  }

  return {
    kind: "live",

    async currentEmail() {
      // This also finishes a sign-in when the page was opened from the email link.
      const { data } = await supabase.auth.getSession();
      return data.session?.user.email ?? null;
    },

    onChange(callback) {
      const { data } = supabase.auth.onAuthStateChange(() => callback());
      return () => data.subscription.unsubscribe();
    },

    async sendSignInLink(email) {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        // Bring them back to My WebHub on whichever site they started from.
        options: { emailRedirectTo: `${window.location.origin}/account/` },
      });
      if (error) throw new Error(error.message);
    },

    async signOut() {
      await supabase.auth.signOut();
    },

    async load() {
      const id = await userId();
      const { data: session } = await supabase.auth.getSession();
      const email = session.session?.user.email ?? "";

      // First visit: create their WebHub profile. If it's already there, nothing changes.
      check(
        (await supabase.from("webhub_profiles").upsert({ id }, { onConflict: "id", ignoreDuplicates: true })).error,
      );

      // Row-level security returns only this customer's rows, so no filters are needed.
      // Requests match their VERIFIED email only (supabase/migrations/0004_requests.sql).
      const requestsQuery = supabase
        .from("webhub_requests")
        .select("reference, kind, app_slug, subject, state, created_at")
        .order("created_at", { ascending: false })
        .limit(20);
      const [profile, saved, alerts, access, notes, requests] = await Promise.all([
        supabase.from("webhub_profiles").select("display_name, calm_motion, product_news").eq("id", id).single(),
        supabase.from("webhub_saved_apps").select("app_slug").order("created_at"),
        supabase.from("webhub_release_alerts").select("app_slug"),
        supabase.from("webhub_app_access").select("app_slug, status"),
        supabase
          .from("webhub_notifications")
          .select("id, title, body, link, read_at, created_at")
          .order("created_at", { ascending: false })
          .limit(20),
        requestsQuery,
      ]);
      [profile, saved, alerts, access, notes].forEach((result) => check(result.error));
      // Before the 0004 table is added, My WebHub still works and shows no requests.
      if (!isMissingTable(requests.error)) check(requests.error);

      return {
        email,
        profile: {
          displayName: profile.data?.display_name ?? "",
          calmMotion: profile.data?.calm_motion ?? false,
          productNews: profile.data?.product_news ?? false,
        },
        saved: (saved.data ?? []).map((row) => row.app_slug),
        alerts: (alerts.data ?? []).map((row) => row.app_slug),
        access: (access.data ?? []).map((row) => ({ slug: row.app_slug, status: row.status })),
        notifications: (notes.data ?? []).map((row) => ({
          id: row.id,
          title: row.title,
          body: row.body,
          link: row.link,
          read: row.read_at !== null,
          createdAt: row.created_at,
        })),
        requests: requests.error
          ? []
          : (requests.data ?? []).map((row) => ({
              reference: row.reference,
              kind: row.kind,
              appSlug: row.app_slug,
              subject: row.subject,
              state: row.state,
              createdAt: row.created_at,
            })),
      };
    },

    async saveProfile(profile) {
      const id = await userId();
      check(
        (
          await supabase
            .from("webhub_profiles")
            .update({
              display_name: profile.displayName.trim() || null,
              calm_motion: profile.calmMotion,
              product_news: profile.productNews,
            })
            .eq("id", id)
        ).error,
      );
    },

    async setSaved(slug, on) {
      const id = await userId();
      const table = supabase.from("webhub_saved_apps");
      const { error } = on
        ? await table.upsert({ user_id: id, app_slug: slug }, { ignoreDuplicates: true })
        : await table.delete().eq("user_id", id).eq("app_slug", slug);
      check(error);
    },

    async setAlert(slug, on) {
      const id = await userId();
      const table = supabase.from("webhub_release_alerts");
      const { error } = on
        ? await table.upsert({ user_id: id, app_slug: slug }, { ignoreDuplicates: true })
        : await table.delete().eq("user_id", id).eq("app_slug", slug);
      check(error);
    },

    async markRead(noteId) {
      check(
        (await supabase.from("webhub_notifications").update({ read_at: new Date().toISOString() }).eq("id", noteId))
          .error,
      );
    },
  };
}

// --- The demo store: a sample account in this browser only -------------------------

function demoSeed(): Dashboard {
  const now = Date.now();
  return {
    email: "sample@webhubapps.com",
    profile: { displayName: "Sample visitor", calmMotion: false, productNews: false },
    saved: ["boreallis", "webhub-hire"],
    alerts: ["the-star-project"],
    access: [{ slug: "boreallis", status: "beta" }],
    notifications: [
      {
        id: "demo-2",
        title: "Your Boreallis beta place is confirmed",
        body: "This is a sample message. Real ones come from Nicolas through the Control Center.",
        link: "/apps/boreallis/",
        read: false,
        createdAt: new Date(now - 2 * 3600_000).toISOString(),
      },
      {
        id: "demo-1",
        title: "Welcome to My WebHub",
        body: "Save apps, turn on release alerts and choose how the site feels.",
        link: null,
        read: true,
        createdAt: new Date(now - 26 * 3600_000).toISOString(),
      },
    ],
    requests: [
      {
        reference: "WH-SAMPLE",
        kind: "beta",
        appSlug: "boreallis",
        subject: null,
        state: "pending",
        createdAt: new Date(now - 3 * 3600_000).toISOString(),
      },
    ],
  };
}

function readDemo(): Dashboard {
  try {
    const raw = localStorage.getItem(DEMO_DATA);
    if (raw) return { ...demoSeed(), ...(JSON.parse(raw) as Partial<Dashboard>) } as Dashboard; // older samples get the new parts
  } catch {
    // Broken or blocked storage: start fresh.
  }
  return demoSeed();
}

function writeDemo(change: (data: Dashboard) => void) {
  const data = readDemo();
  change(data);
  localStorage.setItem(DEMO_DATA, JSON.stringify(data));
}

function toggle(list: string[], slug: string, on: boolean) {
  return on ? Array.from(new Set([...list, slug])) : list.filter((s) => s !== slug);
}

const demoStore: AccountStore = {
  kind: "demo",
  async currentEmail() {
    return readDemo().email;
  },
  onChange(callback) {
    window.addEventListener(CHANGE_EVENT, callback);
    return () => window.removeEventListener(CHANGE_EVENT, callback);
  },
  async sendSignInLink() {
    // The sample account never sends email.
  },
  async signOut() {
    localStorage.removeItem(DEMO_FLAG);
    localStorage.removeItem(DEMO_DATA);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  },
  async load() {
    return readDemo();
  },
  async saveProfile(profile) {
    writeDemo((d) => (d.profile = profile));
  },
  async setSaved(slug, on) {
    writeDemo((d) => (d.saved = toggle(d.saved, slug, on)));
  },
  async setAlert(slug, on) {
    writeDemo((d) => (d.alerts = toggle(d.alerts, slug, on)));
  },
  async markRead(id) {
    writeDemo((d) => d.notifications.forEach((n) => n.id === id && (n.read = true)));
  },
};
