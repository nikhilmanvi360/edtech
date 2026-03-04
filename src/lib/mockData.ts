// Mock data for demo — replace with real API calls
export interface QuizItem {
    id: string
    title: string
    subject: string
    questions: number
    duration: number // minutes
    difficulty: 'Easy' | 'Medium' | 'Hard'
}

export interface AnalyticPoint {
    month: string
    score: number
    predicted: number
    attendance: number
}

export interface StudentRecord {
    id: string
    name: string
    grade: string
    score: number
    attendance: number
    risk: 'Low' | 'Medium' | 'High'
}

export const mockQuizzes: QuizItem[] = [
    { id: '1', title: 'Advanced Calculus Fundamentals', subject: 'Mathematics', questions: 20, duration: 45, difficulty: 'Hard' },
    { id: '2', title: 'Organic Chemistry Basics', subject: 'Chemistry', questions: 15, duration: 30, difficulty: 'Medium' },
    { id: '3', title: 'Classical Mechanics', subject: 'Physics', questions: 25, duration: 60, difficulty: 'Hard' },
    { id: '4', title: 'World History: 1900-2000', subject: 'History', questions: 30, duration: 45, difficulty: 'Easy' },
    { id: '5', title: 'Literary Analysis & Criticism', subject: 'English', questions: 10, duration: 40, difficulty: 'Medium' },
]

export const mockAnalytics: AnalyticPoint[] = [
    { month: 'Sep', score: 72, predicted: 70, attendance: 94 },
    { month: 'Oct', score: 68, predicted: 74, attendance: 89 },
    { month: 'Nov', score: 76, predicted: 78, attendance: 92 },
    { month: 'Dec', score: 81, predicted: 80, attendance: 95 },
    { month: 'Jan', score: 79, predicted: 83, attendance: 91 },
    { month: 'Feb', score: 85, predicted: 87, attendance: 97 },
    { month: 'Mar', score: 89, predicted: 90, attendance: 98 },
]

export const mockStudents: StudentRecord[] = [
    { id: '001', name: 'Arjun Sharma', grade: '11-A', score: 87, attendance: 96, risk: 'Low' },
    { id: '002', name: 'Priya Patel', grade: '11-A', score: 72, attendance: 81, risk: 'Medium' },
    { id: '003', name: 'Rohan Mehta', grade: '11-B', score: 58, attendance: 65, risk: 'High' },
    { id: '004', name: 'Ananya Singh', grade: '11-B', score: 94, attendance: 99, risk: 'Low' },
    { id: '005', name: 'Karan Gupta', grade: '11-C', score: 63, attendance: 72, risk: 'High' },
    { id: '006', name: 'Neha Verma', grade: '11-C', score: 78, attendance: 88, risk: 'Medium' },
    { id: '007', name: 'Vikram Nair', grade: '11-D', score: 91, attendance: 95, risk: 'Low' },
]

export async function predictScore(studyHours: number, attendance: number, subject: string): Promise<number> {
    // Simulate API latency
    await new Promise(r => setTimeout(r, 800))
    // Simple regression: base 40 + hours * 4.2 + attendance * 0.3
    const base = 40
    const fromHours = studyHours * 4.2
    const fromAttendance = attendance * 0.3
    const subjectBonus: Record<string, number> = {
        Mathematics: -3,
        Physics: -2,
        Chemistry: -1,
        Biology: 1,
        English: 2,
        History: 3,
    }
    const bonus = subjectBonus[subject] ?? 0
    const raw = base + fromHours + fromAttendance + bonus
    return Math.min(100, Math.max(0, Math.round(raw)))
}
