"use client";

import { useSyncExternalStore } from "react";

function getSnapshot() {
  return navigator.userAgent.toLowerCase().includes("firefox");
}

function getServerSnapshot() {
  return false; // always false on server
}

function subscribe() {
  return () => {}; // no external subscription needed
}

export function useIsFirefox(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
