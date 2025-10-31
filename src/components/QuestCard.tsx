import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export type Quest = {
	id: string
	title: string
	description: string
	subject: 'Math' | 'English' | 'Science'
	xpReward: number
	completed?: boolean
}

export function QuestCard({ quest, onComplete }: { quest: Quest; onComplete?: (id: string) => void }) {
	return (
		<motion.div
			className="card p-4 flex flex-col gap-3"
			whileHover={{ y: -3 }}
			transition={{ type: 'spring', stiffness: 200, damping: 18 }}
		>
			<div className="flex items-start justify-between gap-3">
				<div>
					<h3 className="font-bold text-lg">{quest.title}</h3>
					<p className="text-sm text-white/70">{quest.description}</p>
				</div>
				<span className="text-primary-300 font-bold">+{quest.xpReward} XP</span>
			</div>
			<div className="flex items-center justify-between">
				<span className="text-xs px-2 py-1 rounded bg-white/10">{quest.subject}</span>
				<button
					className={`btn ${quest.completed ? 'opacity-60 cursor-not-allowed' : ''}`}
					onClick={() => !quest.completed && onComplete?.(quest.id)}
					disabled={quest.completed}
				>
					<CheckCircle2 size={18} className="mr-2" /> Complete
				</button>
			</div>
		</motion.div>
	)
}
