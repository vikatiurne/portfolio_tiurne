"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const getSnapshot = () => String(new Date().getFullYear());

const getServerSnapshot = () => "";

export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return <span suppressHydrationWarning>{year}</span>;
}
