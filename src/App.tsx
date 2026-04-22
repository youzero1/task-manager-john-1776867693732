import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from '@/store'
import { Toaster } from 'sonner'
import Header from '@/components/layout/Header'
import Home from '@/pages/Home'

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </Provider>
  )
}
