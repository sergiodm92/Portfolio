import { ACTIVE_LANDING } from "@/config/landing.config";
import { resolveLanding } from "@/landings/registry";

export default function Home() {
  const { Component } = resolveLanding(ACTIVE_LANDING);
  return <Component />;
}
