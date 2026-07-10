'use client';

import { useGameStore } from '@/lib/game-store';
import { PauseIcon } from './material-icons';
import { PauseResumeOverlay } from './pause-resume-overlay';

export function SinglePlayerPauseButton() {
  const startedAt = useGameStore((s) => s.startedAt);
  const finishedAt = useGameStore((s) => s.finishedAt);
  const pausedAt = useGameStore((s) => s.pausedAt);
  const pauseGame = useGameStore((s) => s.pauseGame);
  const canPause = startedAt !== null && finishedAt === null && pausedAt === null;

  return (
    <button
      type="button"
      onClick={() => pauseGame()}
      disabled={!canPause}
      aria-label="Pause game"
      title="Pause game"
      className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-muted hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
    >
      <PauseIcon size={20} />
    </button>
  );
}

export function SinglePlayerPauseOverlay() {
  const pausedAt = useGameStore((s) => s.pausedAt);
  const resumeGame = useGameStore((s) => s.resumeGame);

  if (pausedAt === null) return null;

  return <PauseResumeOverlay onResume={resumeGame} />;
}
