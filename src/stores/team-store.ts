import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_TEAM,
  TEAM_STORAGE_KEY,
  isTeamId,
  type TeamId,
} from "@/lib/teams";

interface TeamState {
  team: TeamId;
  setTeam: (team: TeamId) => void;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set) => ({
      team: DEFAULT_TEAM,
      setTeam: (team) => set({ team }),
    }),
    {
      name: TEAM_STORAGE_KEY,
      partialize: ({ team }) => ({ team }),
      merge: (persisted, current) => {
        const team = (persisted as Partial<TeamState> | undefined)?.team;
        return isTeamId(team) ? { ...current, team } : current;
      },
    },
  ),
);
