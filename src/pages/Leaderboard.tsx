const users = [
	{ id: 'u1', name: 'Ava', xp: 840 },
	{ id: 'u2', name: 'Ben', xp: 710 },
	{ id: 'u3', name: 'Kai', xp: 680 },
	{ id: 'u4', name: 'Mia', xp: 640 },
]

export function Leaderboard() {
	return (
		<div className="card p-6">
			<h2 className="text-xl font-bold mb-4">Top Adventurers</h2>
			<ol className="space-y-2">
				{users.map((u, i) => (
					<li key={u.id} className="flex items-center justify-between bg-white/5 rounded-lg px-4 py-2">
						<span className="text-white/80">#{i + 1} {u.name}</span>
						<span className="font-bold text-primary-300">{u.xp} XP</span>
					</li>
				))}
			</ol>
		</div>
	)
}
