"use client";

// My WebHub: the signed-in customer's dashboard.
//
// Sections, top to bottom:
//   1. Welcome line, email and Sign out
//   2. Messages (notifications from the studio)
//   3. Your apps: access the studio gave them, with a link to continue
//   4. Saved apps
//   5. Release alerts: one switch per app
//   6. Your requests (beta requests, enquiries and support messages sent with their verified email)
//   7. Preferences: name, calm motion, product news
//
// Each change is saved straight away and shown at once. If saving fails, the
// screen goes back to how it was and says so.

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { useAccount } from "@/lib/useAccount";
import { setVisitorStill } from "@/lib/motion";
import { AccountNotReadyError, type AccessStatus, type Dashboard, type Profile } from "@/lib/account";

type AppInfo = { slug: string; name: string; summary: string; destination: string };

const accessLabels: Record<AccessStatus, string> = {
  waitlist: "On the waiting list",
  beta: "Beta access",
  active: "Active",
  paused: "Paused",
  ended: "Ended",
};

const requestStates: Record<string, string> = {
  pending: "Pending review",
  approved: "Approved",
  declined: "Not this time",
  new: "Received",
  in_progress: "In progress",
  replied: "Replied by email",
  closed: "Closed",
};

function requestTitle(kind: "beta" | "project" | "support", app?: string, subject?: string | null) {
  if (kind === "beta") return `Beta request${app ? ` for ${app}` : ""}`;
  if (kind === "project") return "Project enquiry";
  return `Support: ${subject ?? "message"}${app ? ` (${app})` : ""}`;
}

export function MyWebHub({ products }: { products: AppInfo[] }) {
  const account = useAccount();
  const [data, setData] = useState<Dashboard | null>(null);
  const [problem, setProblem] = useState<"not-ready" | "failed" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const appBySlug = (slug: string) => products.find((p) => p.slug === slug);

  // If someone signs in as a different customer (for example in another tab),
  // never show the previous customer's dashboard while the new one loads.
  const current = data && account.status === "signed-in" && data.email === account.email ? data : null;

  // Load the dashboard once someone is signed in.
  const load = useCallback(async () => {
    if (account.status !== "signed-in") return;
    setData(null); // clear the old dashboard first
    try {
      const loaded = await account.store.load();
      setData(loaded);
      setProblem(null);
      if (loaded.profile.calmMotion) setVisitorStill(true); // their saved choice follows them
    } catch (e) {
      setProblem(e instanceof AccountNotReadyError ? "not-ready" : "failed");
    }
    // Reload only when a different person signs in, not on every session refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account.status, account.email]);

  useEffect(() => {
    load();
  }, [load]);

  // Show the change at once, then save it. If saving fails, only that one
  // change is undone on screen, so other changes made meanwhile stay.
  async function change(
    apply: (d: Dashboard) => Dashboard,
    undo: (d: Dashboard) => Dashboard,
    save: () => Promise<void>,
    done?: string,
  ) {
    setData((d) => (d ? apply(d) : d));
    try {
      await save();
      if (done) setNotice(done);
    } catch {
      setData((d) => (d ? undo(d) : d));
      setNotice("That didn't save. Please try again.");
    }
  }

  // --- Before the dashboard can show --------------------------------------------

  if (account.status === "loading" || (account.status === "signed-in" && !current && !problem)) {
    return <Frame title="My WebHub">Opening your dashboard…</Frame>;
  }

  if (account.status !== "signed-in") {
    return (
      <Frame title="My WebHub">
        <p>Sign in to save apps, follow releases and check on your requests.</p>
        <Link href="/sign-in/" className={`${buttonClass("primary")} mt-8`}>
          Sign in
        </Link>
      </Frame>
    );
  }

  if (problem || !current) {
    return (
      <Frame title="My WebHub">
        <p>
          {problem === "not-ready"
            ? `You're signed in as ${account.email}, but My WebHub isn't switched on yet. Please check back soon.`
            : "We couldn't open your dashboard just now. Please try again in a moment."}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={load} className={buttonClass("glass")}>
            Try again
          </button>
          <button type="button" onClick={() => account.store.signOut()} className={buttonClass("quiet")}>
            Sign out
          </button>
        </div>
      </Frame>
    );
  }

  // --- The dashboard ------------------------------------------------------------

  const dash = current; // the signed-in customer's dashboard
  const store = account.store;
  const name = dash.profile.displayName || dash.email.split("@")[0];
  const unread = dash.notifications.filter((n) => !n.read).length;

  return (
    <div className="py-12 sm:py-20">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">My WebHub{store.kind === "demo" ? " · sample account" : ""}</p>
          <h1 className="display mt-6">Welcome, {name}</h1>
          <p className="mt-4 text-mist">Signed in as {dash.email}</p>
        </div>
        <button type="button" onClick={() => store.signOut()} className={buttonClass("glass")}>
          Sign out
        </button>
      </header>

      {store.kind === "demo" && (
        <p className="mt-8 rounded-2xl border border-highlight/40 bg-highlight/10 p-4 text-[15px] text-[#fbd0fd]">
          This is a sample account for the preview. Changes stay in this browser only, and signing out clears them.
        </p>
      )}

      {/* Short "saved" or "didn't save" messages, read out by screen readers */}
      <p role="status" aria-live="polite" className="mt-6 min-h-6 text-sm font-semibold text-action">
        {notice}
      </p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <Panel title={unread ? `Messages (${unread} new)` : "Messages"}>
          {dash.notifications.length === 0 ? (
            <Empty>Nothing new. Messages about your apps and requests will appear here.</Empty>
          ) : (
            <ul className="divide-y divide-line-soft">
              {dash.notifications.map((note) => (
                <li key={note.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    {!note.read && (
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-action shadow-[0_0_8px_#4ee9ff]" />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">
                        {note.title}
                        {!note.read && <span className="sr-only"> (new)</span>}
                      </p>
                      {note.body && <p className="mt-1 text-[15px] leading-relaxed text-mist">{note.body}</p>}
                      <p className="mt-1 text-xs text-haze">{new Date(note.createdAt).toLocaleString()}</p>
                      <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
                        {note.link && (
                          <Link href={note.link} className="font-semibold text-action underline-offset-4 hover:underline">
                            Open
                          </Link>
                        )}
                        {!note.read && (
                          <button
                            type="button"
                            className="font-semibold text-mist underline-offset-4 hover:text-ink hover:underline"
                            onClick={() =>
                              change(
                                (d) => setRead(d, note.id, true),
                                (d) => setRead(d, note.id, false),
                                () => store.markRead(note.id),
                              )
                            }
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Your apps">
          {dash.access.length === 0 ? (
            <Empty>When you join a beta or get access to one of our apps, it shows here with a link to continue.</Empty>
          ) : (
            <ul className="grid gap-3">
              {dash.access.map(({ slug, status }) => {
                const app = appBySlug(slug);
                return (
                  <li key={slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line-soft p-4">
                    <div>
                      <p className="font-semibold text-ink">{app?.name ?? slug}</p>
                      <p className="text-sm text-mist">{accessLabels[status]}</p>
                    </div>
                    {app && (status === "beta" || status === "active") && (
                      <a href={app.destination} className="text-sm font-semibold text-action underline-offset-4 hover:underline">
                        Continue to {app.name}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Saved apps">
          {dash.saved.length === 0 ? (
            <Empty>
              Nothing saved yet. Press Save on any app in <Link href="/apps/" className="text-action underline-offset-4 hover:underline">Our apps</Link>.
            </Empty>
          ) : (
            <ul className="grid gap-3">
              {dash.saved.map((slug) => {
                const app = appBySlug(slug);
                return (
                  <li key={slug} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line-soft p-4">
                    <div className="min-w-0">
                      <Link href={`/apps/${slug}/`} className="font-semibold text-ink underline-offset-4 hover:underline">
                        {app?.name ?? slug}
                      </Link>
                      {app && <p className="text-sm text-mist">{app.summary}</p>}
                    </div>
                    <button
                      type="button"
                      className="text-sm font-semibold text-mist underline-offset-4 hover:text-ink hover:underline"
                      aria-label={`Remove ${app?.name ?? slug} from saved apps`}
                      onClick={() =>
                        change(
                          (d) => ({ ...d, saved: toggle(d.saved, slug, false) }),
                          (d) => ({ ...d, saved: toggle(d.saved, slug, true) }),
                          () => store.setSaved(slug, false),
                          `Removed ${app?.name ?? slug}.`,
                        )
                      }
                    >
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Release alerts">
          <p className="mb-4 text-[15px] leading-relaxed text-mist">
            Hear when an app opens, changes status or has launch news. Alerts appear in Messages here; emails come later.
          </p>
          <ul className="grid gap-2">
            {products.map((app) => {
              const on = dash.alerts.includes(app.slug);
              return (
                <li key={app.slug}>
                  <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-line-soft p-4">
                    <span className="font-semibold text-ink">{app.name}</span>
                    <input
                      type="checkbox"
                      role="switch"
                      checked={on}
                      className="h-5 w-5 shrink-0 accent-[#4ee9ff]"
                      onChange={() =>
                        change(
                          (d) => ({ ...d, alerts: toggle(d.alerts, app.slug, !on) }),
                          (d) => ({ ...d, alerts: toggle(d.alerts, app.slug, on) }),
                          () => store.setAlert(app.slug, !on),
                          on ? `Alerts off for ${app.name}.` : `Alerts on for ${app.name}.`,
                        )
                      }
                    />
                  </label>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title="Your requests">
          {dash.requests.length === 0 ? (
            <Empty>
              Beta requests, project enquiries and support messages you send with {dash.email} will show here, with their
              reference numbers. They connect to your account only through this verified email address.
            </Empty>
          ) : (
            <ul className="divide-y divide-line-soft">
              {dash.requests.map((r) => (
                <li key={r.reference} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <div>
                    <p className="font-semibold text-ink">
                      {requestTitle(r.kind, r.appSlug ? appBySlug(r.appSlug)?.name : undefined, r.subject)}
                    </p>
                    <p className="text-sm text-[#8b8ea8]">
                      {r.reference} · sent {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-mist">{requestStates[r.state] ?? r.state}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Preferences
          // A new key resets the form when another customer signs in or a save is undone.
          key={`${dash.email}:${JSON.stringify(dash.profile)}`}
          profile={dash.profile}
          onSave={(profile) => {
            const before = dash.profile;
            change(
              (d) => ({ ...d, profile }),
              (d) => ({ ...d, profile: before }),
              async () => {
                await store.saveProfile(profile);
                setVisitorStill(profile.calmMotion);
              },
              "Preferences saved.",
            );
          }}
        />
      </div>
    </div>
  );
}

// --- Small pieces ---------------------------------------------------------------

// Add or remove one app slug from a list.
function toggle(list: string[], slug: string, on: boolean) {
  return on ? Array.from(new Set([...list, slug])) : list.filter((s) => s !== slug);
}

// Mark one message read or unread.
function setRead(d: Dashboard, id: string, read: boolean): Dashboard {
  return { ...d, notifications: d.notifications.map((n) => (n.id === id ? { ...n, read } : n)) };
}

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="py-24">
      <p className="eyebrow">My WebHub</p>
      <h1 className="display mt-6">{title}</h1>
      <div className="lead mt-6 max-w-2xl">{children}</div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="surface rounded-[28px] p-6 sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] leading-relaxed text-mist">{children}</p>;
}

// The preferences form: changes are saved together when they press Save.
function Preferences({ profile, onSave }: { profile: Profile; onSave: (p: Profile) => void }) {
  const [draft, setDraft] = useState(profile);
  const changed = JSON.stringify(draft) !== JSON.stringify(profile);

  return (
    <section className="surface rounded-[28px] p-6 sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-ink">Preferences</h2>
      <form
        className="mt-5 grid gap-5"
        data-keep-clear
        onSubmit={(e) => {
          e.preventDefault();
          onSave(draft);
        }}
      >
        <div>
          <label htmlFor="display-name" className="block text-[15px] font-semibold text-ink">
            Your name on WebHub
          </label>
          <input
            id="display-name"
            className="field mt-2.5"
            maxLength={80}
            autoComplete="nickname"
            value={draft.displayName}
            onChange={(e) => setDraft({ ...draft, displayName: e.target.value })}
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line-soft p-4 text-[15px] leading-relaxed text-mist">
          <input
            type="checkbox"
            checked={draft.calmMotion}
            onChange={(e) => setDraft({ ...draft, calmMotion: e.target.checked })}
            className="mt-1 h-5 w-5 shrink-0 accent-[#4ee9ff]"
          />
          <span>
            <span className="font-semibold text-ink">Keep the site still.</span> Stops animations on every device where
            you sign in.
          </span>
        </label>

        {/* Kept apart from everything else, and off unless they turn it on */}
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line-soft p-4 text-[15px] leading-relaxed text-mist">
          <input
            type="checkbox"
            checked={draft.productNews}
            onChange={(e) => setDraft({ ...draft, productNews: e.target.checked })}
            className="mt-1 h-5 w-5 shrink-0 accent-[#4ee9ff]"
          />
          <span>
            <span className="font-semibold text-ink">Send me occasional news about WebHub Apps.</span> Optional, and
            separate from your account and release alerts.
          </span>
        </label>

        <div>
          <button type="submit" disabled={!changed} className={`${buttonClass("primary")} disabled:opacity-50`}>
            Save preferences
          </button>
        </div>
      </form>
    </section>
  );
}
