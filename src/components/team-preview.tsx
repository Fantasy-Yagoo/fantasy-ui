"use client";

import { TEAMS } from "@/lib/teams";
import { useTeamStore } from "@/stores/team-store";

/** Temporary: checks tokens, fonts and team theming. Remove with the setup page. */
export function TeamPreview() {
  const { team, setTeam } = useTeamStore();

  return (
    <>
      <section className="rounded-lg bg-brand-strong p-5 text-on-brand shadow-card">
        <h1 className="font-display text-number">FANTASY YAGOO</h1>
        <p className="font-display text-score">412.6</p>
        <p className="text-label">프로젝트 초기 세팅 확인용 화면</p>
      </section>
      <ul className="grid grid-cols-2 gap-2">
        {TEAMS.map(({ id, name }) => (
          <li key={id}>
            <button
              type="button"
              aria-pressed={team === id}
              onClick={() => setTeam(id)}
              className="w-full rounded-md border border-line bg-surface p-3 text-label-strong aria-pressed:border-brand aria-pressed:bg-brand-subtle"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
