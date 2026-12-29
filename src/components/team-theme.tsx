"use client";

import { useEffect } from "react";
import { useTeamStore } from "@/stores/team-store";

/** Keeps data-team on <html> in step with the selected team. */
export function TeamTheme() {
  const team = useTeamStore((state) => state.team);

  useEffect(() => {
    document.documentElement.dataset.team = team;
  }, [team]);

  return null;
}
