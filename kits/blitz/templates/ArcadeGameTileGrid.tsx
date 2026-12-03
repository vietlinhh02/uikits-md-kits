"use client";

import { useState } from "react";
import { Fire, GameController, Play, Trophy, UsersThree } from "@phosphor-icons/react";

export interface ArcadeGameCard {
  id: string;
  title: string;
  genre: "Action" | "Racing" | "Puzzle";
  players: string;
  badge: string;
  gradient: string;
}

const DEFAULT_GAMES: ArcadeGameCard[] = [
  {
    id: "g1",
    title: "Orbit Drift Turbo",
    genre: "Racing",
    players: "2,840",
    badge: "HOT",
    gradient: "linear-gradient(285deg, #171d2e 20%, #154a6f 100%)",
  },
  {
    id: "g2",
    title: "Hexa Siege .IO",
    genre: "Action",
    players: "3,180",
    badge: "2P",
    gradient: "linear-gradient(285deg, #171d2e 20%, #68294d 100%)",
  },
  {
    id: "g3",
    title: "Prism Shift Logic",
    genre: "Puzzle",
    players: "1,490",
    badge: "NEW",
    gradient: "linear-gradient(285deg, #171d2e 20%, #1f645c 100%)",
  },
];

/**
 * Interactive high-density browser game discovery grid
 * implementing Blitz v2.1.0 squircle tiles, lime/violet pops, and tactile 3D Play trigger.
 */
export function ArcadeGameTileGrid({ games = DEFAULT_GAMES }: { games?: ArcadeGameCard[] }) {
  const [genre, setGenre] = useState<"All" | ArcadeGameCard["genre"]>("All");
  const [launchedId, setLaunchedId] = useState<string>(DEFAULT_GAMES[0].id);

  const visible = games.filter((g) => genre === "All" || g.genre === genre);
  const activeGame = games.find((g) => g.id === launchedId) ?? games[0];

  return (
    <section
      aria-label="Game Discovery Grid"
      className="rounded-[16px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] p-4 sm:p-5 space-y-4"
    >
      {/* Genre Filter Pills + Active Session Readout */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Action", "Racing", "Puzzle"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                genre === g
                  ? "bg-[#c7ff5b] text-[#0f1a00]"
                  : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] tabular-nums">
          <Fire className="h-3.5 w-3.5 text-[#c7ff5b]" weight="fill" />
          <span>NOW READY: {activeGame.title}</span>
        </div>
      </div>

      {/* Squircle Game Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {visible.map((game) => {
          const isCurrent = game.id === launchedId;
          return (
            <div
              key={game.id}
              style={{ background: game.gradient }}
              className={`group flex flex-col justify-between rounded-[16px] border p-4 transition-transform duration-150 hover:-translate-y-0.5 ${
                isCurrent ? "border-[#c7ff5b]" : "border-[var(--border)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c7ff5b]">
                  {game.badge}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-white/80">
                  <UsersThree className="h-3.5 w-3.5" />
                  {game.players}
                </span>
              </div>

              <div className="my-5 flex items-center gap-2.5 text-white">
                <GameController className="h-6 w-6 text-[#00e5ff]" weight="fill" />
                <div>
                  <h3 className="text-sm font-bold leading-tight">{game.title}</h3>
                  <div className="font-mono text-[10.5px] text-white/70">{game.genre} Arena</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLaunchedId(game.id)}
                className="flex w-full items-center justify-center gap-1.5 rounded-[12px] bg-[#6842ff] py-2 font-mono text-xs font-bold text-white shadow-[0_4px_0_#311b92] active:translate-y-[2px] active:shadow-[0_2px_0_#311b92] transition-all cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" weight="fill" />
                <span>{isCurrent ? "STAGE LOADED" : "PLAY INSTANTLY"}</span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--muted)] pt-1">
        <span className="inline-flex items-center gap-1.5">
          <Trophy className="h-3.5 w-3.5 text-[#c7ff5b]" weight="fill" />
          60FPS WEBGL CONTAINER · ZERO INSTALL
        </span>
        <span className="tabular-nums">PING 18ms</span>
      </div>
    </section>
  );
}
