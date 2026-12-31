"use client";

// React hook: who is signed in, and the store to talk to (see lib/account.ts).
//
//   status "loading"     still checking (the first moment after the page opens)
//   status "unavailable" no database settings and no sample account: sign-in is off
//   status "signed-out"  nobody is signed in
//   status "signed-in"   email holds their address

import { useEffect, useState } from "react";
import { CHANGE_EVENT, getAccountStore, type AccountStore } from "./account";

type AccountState =
  | { status: "loading" | "unavailable" | "signed-out"; email: null; store: AccountStore | null }
  | { status: "signed-in"; email: string; store: AccountStore };

export function useAccount(): AccountState {
  const [state, setState] = useState<AccountState>({ status: "loading", email: null, store: null });

  useEffect(() => {
    let active = true;
    let listeningTo: AccountStore["kind"] | null = null;
    let stopListening = () => {};

    // Read who is signed in from the store in use.
    async function readEmail(store: AccountStore) {
      const email = await store.currentEmail().catch(() => null);
      if (!active) return;
      setState(email ? { status: "signed-in", email, store } : { status: "signed-out", email: null, store });
    }

    // Pick the store (live or sample), listen to it once, then read who is signed in.
    function pickStore() {
      const store = getAccountStore();
      if (!store) {
        stopListening();
        listeningTo = null;
        setState({ status: "unavailable", email: null, store: null });
        return;
      }
      if (listeningTo !== store.kind) {
        stopListening();
        stopListening = store.onChange(() => readEmail(store));
        listeningTo = store.kind;
      }
      readEmail(store);
    }

    pickStore();
    // Starting or ending the sample account switches stores, so pick again.
    window.addEventListener(CHANGE_EVENT, pickStore);
    return () => {
      active = false;
      stopListening();
      window.removeEventListener(CHANGE_EVENT, pickStore);
    };
  }, []);

  return state;
}
