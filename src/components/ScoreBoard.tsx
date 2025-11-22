interface ScoreBoardProps {
    score: number;
    streak: number;
}

export function ScoreBoard({ score, streak }: ScoreBoardProps) {
    return (
        <div className="flex w-full justify-between px-8 pb-4 text-slate-900">
            <div className="flex flex-col items-center">
                <span className="text-sm font-medium uppercase tracking-wider opacity-80">Score</span>
                <span className="text-2xl font-bold">{score}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-sm font-medium uppercase tracking-wider opacity-80">Streak</span>
                <span className="text-2xl font-bold text-orange-400">🔥 {streak}</span>
            </div>
        </div>
    );
}
