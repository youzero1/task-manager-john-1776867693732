import { CheckSquare } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b bg-card shadow-sm">
      <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4">
        <CheckSquare className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight text-foreground">My Todo List</h1>
      </div>
    </header>
  )
}
