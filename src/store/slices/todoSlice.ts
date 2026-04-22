import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Todo, Priority, FilterType } from '@/types'

interface TodoState {
  todos: Todo[]
  filter: FilterType
}

const initialState: TodoState = {
  todos: [],
  filter: 'all',
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ text: string; priority: Priority }>) => {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: action.payload.text,
        completed: false,
        priority: action.payload.priority,
        createdAt: Date.now(),
      }
      state.todos.unshift(newTodo)
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find((t) => t.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload)
    },
    editTodo: (state, action: PayloadAction<{ id: string; text: string; priority: Priority }>) => {
      const todo = state.todos.find((t) => t.id === action.payload.id)
      if (todo) {
        todo.text = action.payload.text
        todo.priority = action.payload.priority
      }
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter((t) => !t.completed)
    },
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload
    },
  },
})

export const { addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, setFilter } =
  todoSlice.actions
export default todoSlice.reducer
