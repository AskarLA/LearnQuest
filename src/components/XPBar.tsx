import { motion } from 'framer-motion'

export function XPBar({ xp, xpToLevel }: { xp: number; xpToLevel: number }) {
	const pct = Math.min(100, Math.round((xp / xpToLevel) * 100))
	return (
		<div className="w-full">
			<div className="flex items-end justify-between text-xs text-white/70 mb-1">
				<span>XP</span>
				<span>
					{xp}/{xpToLevel}
				</span>
			</div>
			<div className="h-3 rounded-full bg-white/10 overflow-hidden">
				<motion.div
					className="h-full bg-gradient-to-r from-primary-400 to-primary-600"
					initial={{ width: 0 }}
					animate={{ width: `${pct}%` }}
					transition={{ type: 'spring', stiffness: 120, damping: 20 }}
				/>
			</div>
		</div>
	)
}
