import { useState } from 'react'
import { useAppDispatch } from '@/store'
import { toggleTodo, deleteTodo, editTodo } from '@/store/slices/todoSlice'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Pencil, Trash2, Check, X } from 'lucide-react'
import type { Todo, Priority } from '@/types'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

type TodoItemProps = {
  todo: Todo
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: { label: 'Low', className: 'bg-green-100 text-green-800 border-green-200' },
  medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  high: { label: 'High', className: 'bg-red-100 text-red-800 border-red-200' },
}

export default function TodoItem({ todo }: TodoItemProps) {
  const dispatch = useAppDispatch()
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority)

  function handleToggle() {
    dispatch(toggleTodo(todo.id))
  }

  function handleDelete() {
    dispatch(deleteTodo(todo.id))
    toast.success('Task deleted.')
  }

  function handleEditSave() {
    const trimmed = editText.trim()
    if (!trimmed) {
      toast.error('Task cannot be empty.')
      return
    }
    dispatch(editTodo({ id: todo.id, text: trimmed, priority: editPriority }))
    setEditing(false)
    toast.success('Task updated.')
  }

  function handleEditCancel() {
    setEditText(todo.text)
    setEditPriority(todo.priority)
    setEditing(false)
  }

  const { className: badgeClass, label: badgeLabel } = priorityConfig[todo.priority]

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-lg border bg-card px-4 py-3 shadow-sm transition-all',
        todo.completed && 'opacity-60'
      )}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={handleToggle}
        className="shrink-0"
      />

      {editing ? (
        <div className="flex flex-1 items-center gap-2">
          <Input
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            className="flex-1"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEditSave()
              if (e.key === 'Escape') handleEditCancel()
            }}
          />
          <Select value={editPriority} onValueChange={(v) => setEditPriority(v as Priority)}>
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
          <Button size="icon" variant="ghost" onClick={handleEditSave}>
            <Check className="h-4 w-4 text-green-600" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleEditCancel}>
            <X className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      ) : (
        <>
          <span
            className={cn(
              'flex-1 text-sm',
              todo.completed && 'line-through text-muted-foreground'
            )}
          >
            {todo.text}
          </span>
          <Badge className={cn('text-xs border', badgeClass)}>{badgeLabel}</Badge>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setEditing(true)}
            disabled={todo.completed}
          >
            <Pencil className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button size="icon" variant="ghost" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </>
      )}
    </div>
  )
}
