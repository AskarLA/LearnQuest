import { useState } from 'react'
import { QuestCard, Quest } from '../components/QuestCard'

const seedQuests: Quest[] = [
	{ id: 'm1', title: 'Algebra Basics', description: 'Solve 5 linear equations', subject: 'Math', xpReward: 50 },
	{ id: 'e1', title: 'Vocabulary Boost', description: 'Learn 10 new words', subject: 'English', xpReward: 40 },
	{ id: 's1', title: 'Plant Cells', description: 'Read about cell organelles', subject: 'Science', xpReward: 45 },
	{ id: 'm2', title: 'Fractions Practice', description: 'Simplify 10 fractions', subject: 'Math', xpReward: 55 },
]

export function Quests() {
	const [items, setItems] = useState(seedQuests)

	function handleComplete(id: string) {
		setItems(prev => prev.map(q => (q.id === id ? { ...q, completed: true } : q)))
		// TODO: Integrate with Firebase action to add XP and record completion
	}

	return (
		<div className="grid gap-4 md:grid-cols-2">
			{items.map(q => (
				<QuestCard key={q.id} quest={q} onComplete={handleComplete} />
			))}
		</div>
	)
}
