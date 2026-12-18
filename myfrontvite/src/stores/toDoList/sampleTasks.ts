import type { postIt } from '@/components/toDolist/types/type'

const createTask = (id: number, title: string, data: Partial<postIt>): postIt => ({
    id,
    title,
    isDone: false,
    isImportant: false,
    isEdit: false,
    status: 'add',
    deadLineDate: '',
    deadLineTime: null,
    comment: '',
    file: { file: null, date: '' },
    ...data
})

// 日期以首次開啟的時間計算，範例才不會一打開就過期
export const createSampleTasks = (): postIt[] => {
    const deadLine = new Date()
    deadLine.setDate(deadLine.getDate() + 3)
    return [
        createTask(1, '準備專案簡報', { isImportant: true }),
        createTask(2, '繳交週報', { deadLineDate: deadLine.toISOString() }),
        createTask(3, '整理會議紀錄', {
            file: { file: new File([], '會議紀錄.pdf'), name: '會議紀錄.pdf', date: new Date() }
        }),
        createTask(4, '預約健康檢查', { isDone: true })
    ]
}
