import { db } from '../firebase/config'
import { collection, doc, getDocs, increment, query, setDoc, Timestamp, updateDoc, where } from 'firebase/firestore'

export type UserDoc = { id: string; name: string; email: string; avatar?: string; level: number; xp: number; joinedAt: number; favoriteSubject?: string }
export type QuestDoc = { id: string; title: string; description: string; subject: 'Math' | 'English' | 'Science'; xpReward: number; completedBy?: string[] }
export type ProgressDoc = { id: string; userId: string; questId: string; completedAt: number; xpEarned: number }

export async function getQuests(): Promise<QuestDoc[]> {
	const snap = await getDocs(collection(db, 'quests'))
	return snap.docs.map(d => ({ id: d.id, ...(d.data() as Omit<QuestDoc, 'id'>) }))
}

export async function completeQuest(userId: string, questId: string, xp: number) {
	const progressRef = doc(collection(db, 'progress'))
	await setDoc(progressRef, { id: progressRef.id, userId, questId, completedAt: Timestamp.now().toMillis(), xpEarned: xp } as ProgressDoc)
	const userRef = doc(db, 'users', userId)
	await updateDoc(userRef, { xp: increment(xp) })
	// naive level up every 300 xp
	// In a real app, compute level and set.
}

export async function getLeaderboard(limit = 10): Promise<UserDoc[]> {
	// NOTE: Firestore needs composite index for orderBy('xp','desc') in some cases
	const usersCol = collection(db, 'users')
	const snap = await getDocs(query(usersCol))
	const all = snap.docs.map(d => ({ id: d.id, ...(d.data() as Omit<UserDoc, 'id'>) }))
	return all.sort((a, b) => b.xp - a.xp).slice(0, limit)
}

export async function seedSampleQuests() {
	const quests: Omit<QuestDoc, 'id'>[] = [
		{ title: 'Algebra Basics', description: 'Solve 5 linear equations', subject: 'Math', xpReward: 50 },
		{ title: 'Vocabulary Boost', description: 'Learn 10 new words', subject: 'English', xpReward: 40 },
		{ title: 'Plant Cells', description: 'Read about organelles', subject: 'Science', xpReward: 45 },
		{ title: 'Fractions Practice', description: 'Simplify 10 fractions', subject: 'Math', xpReward: 55 },
	]
	for (const q of quests) {
		const ref = doc(collection(db, 'quests'))
		await setDoc(ref, { id: ref.id, ...q } as QuestDoc)
	}
}
