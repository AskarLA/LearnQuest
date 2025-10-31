import { XPBar } from '../components/XPBar'
import { motion } from 'framer-motion'

export function Dashboard() {
	// Placeholder user state for MVP without live auth
	const level = 3
	const xp = 240
	const xpToLevel = 300
	return (
		<div className="grid gap-6 md:grid-cols-2">
			<section className="card p-6">
				<h2 className="text-xl font-bold mb-2">Your Progress</h2>
				<p className="text-white/70 mb-4">Level {level}</p>
				<XPBar xp={xp} xpToLevel={xpToLevel} />
			</section>
			<motion.section className="card p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
				<h2 className="text-xl font-bold mb-2">Current Quest</h2>
				<p className="text-white/70">Finish 3 algebra practice problems.</p>
			</motion.section>
		</div>
	)
}
