import { useAppSelector } from '@/store'
import TodoItem from './TodoItem'
import { ClipboardList } from 'lucide-react'

export default function TodoList() {
  const { todos, filter } = useAppSelector((state) => state.todos)

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
        <ClipboardList className="h-12 w-12 opacity-30" />
        <p className="text-sm">
          {filter === 'completed'
            ? 'No completed tasks yet.'
            : filter === 'active'
            ? 'No active tasks. Great job!'
            : 'No tasks yet. Add one above!'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
