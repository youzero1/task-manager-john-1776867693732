import AddTodoForm from '@/components/todo/AddTodoForm'
import TodoFilters from '@/components/todo/TodoFilters'
import TodoList from '@/components/todo/TodoList'
import { useAppSelector } from '@/store'

export default function Home() {
  const total = useAppSelector((state) => state.todos.todos.length)
  const completed = useAppSelector(
    (state) => state.todos.todos.filter((t) => t.completed).length
  )

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 rounded-xl border bg-card p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-sm text-muted-foreground">
            {total === 0
              ? 'No tasks yet.'
              : `${completed} of ${total} task${total !== 1 ? 's' : ''} completed`}
          </p>
          {total > 0 && (
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
              />
            </div>
          )}
        </div>
        <AddTodoForm />
      </div>

      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="mb-4">
          <TodoFilters />
        </div>
        <TodoList />
      </div>
    </main>
  )
}
