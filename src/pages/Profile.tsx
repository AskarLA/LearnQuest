import { useState } from 'react'

export function Profile() {
	const [favorite, setFavorite] = useState<'Math' | 'English' | 'Science'>('Math')
	return (
		<div className="grid gap-6 md:grid-cols-2">
			<section className="card p-6 flex items-center gap-4">
				<img src="https://api.dicebear.com/9.x/thumbs/svg?seed=hero" className="h-16 w-16 rounded-xl" />
				<div>
					<h2 className="text-xl font-bold">Player One</h2>
					<p className="text-white/70 text-sm">Joined just now</p>
				</div>
			</section>
			<section className="card p-6">
				<h3 className="font-semibold mb-2">Favorite Subject</h3>
				<div className="flex gap-2">
					{(['Math','English','Science'] as const).map(s => (
						<button key={s} className={`btn ${favorite === s ? '' : 'bg-white/10 text-white hover:bg-white/20'}`} onClick={() => setFavorite(s)}>
							{s}
						</button>
					))}
				</div>
			</section>
		</div>
	)
}
