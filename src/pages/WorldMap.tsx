import { motion } from 'framer-motion'

const nodes = [
	{ id: 'n1', label: 'Start', unlocked: true, x: 10, y: 70 },
	{ id: 'n2', label: 'Forest of Fractions', unlocked: true, x: 30, y: 50 },
	{ id: 'n3', label: 'Grammar Grove', unlocked: false, x: 55, y: 60 },
	{ id: 'n4', label: 'Science Summit', unlocked: false, x: 75, y: 40 },
]

export function WorldMap() {
	return (
		<div className="card p-4 relative h-[420px]">
			<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?q=80&w=1280&auto=format&fit=crop')] bg-cover bg-center rounded-2xl opacity-20" />
			<svg className="absolute inset-0 w-full h-full">
				<path d="M10 350 C 150 200, 300 200, 500 120" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none" />
			</svg>
			{nodes.map((n, i) => (
				<motion.button
					key={n.id}
					className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl ${n.unlocked ? 'bg-primary-600 text-white shadow-glow' : 'bg-white/10 text-white/50 border border-white/10'}`}
					style={{ left: `${n.x}%`, top: `${n.y}%` }}
					whileHover={n.unlocked ? { scale: 1.05 } : undefined}
					transition={{ delay: i * 0.05 }}
				>
					{n.label}
				</motion.button>
			))}
		</div>
	)
}
