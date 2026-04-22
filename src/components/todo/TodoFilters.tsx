import { useAppDispatch, useAppSelector } from '@/store'
import { setFilter, clearCompleted } from '@/store/slices/todoSlice'
import { Button } from '@/components/ui/button'
import type { FilterType } from '@/types'
import { cn } from '@/lib/utils'

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
]

export default function TodoFilters() {
  const dispatch = useAppDispatch()
  const currentFilter = useAppSelector((state) => state.todos.filter)
  const completedCount = useAppSelector(
    (state) => state.todos.todos.filter((t) => t.completed).length
  )

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={currentFilter === f.value ? 'default' : 'ghost'}
            size="sm"
            onClick={() => dispatch(setFilter(f.value))}
            className={cn(
              'text-sm',
              currentFilter === f.value && 'font-semibold'
            )}
          >
            {f.label}
          </Button>
        ))}
      </div>
      {completedCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearCompleted())}
          className="text-sm text-muted-foreground hover:text-destructive"
        >
          Clear completed ({completedCount})
        </Button>
      )}
    </div>
  )
}
