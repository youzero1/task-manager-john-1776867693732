import { useState } from 'react'
import { useAppDispatch } from '@/store'
import { addTodo } from '@/store/slices/todoSlice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus } from 'lucide-react'
import type { Priority } from '@/types'
import { toast } from 'sonner'

export default function AddTodoForm() {
  const dispatch = useAppDispatch()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) {
      toast.error('Please enter a task.')
      return
    }
    dispatch(addTodo({ text: trimmed, priority }))
    setText('')
    setPriority('medium')
    toast.success('Task added!')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        placeholder="Add a new task…"
        className="flex-1"
      />
      <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit" size="icon">
        <Plus className="h-5 w-5" />
      </Button>
    </form>
  )
}
