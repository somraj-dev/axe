import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2400,
          style: {
            background: '#282c3f',
            color: '#ffffff',
            fontSize: '13px',
            fontWeight: 600,
            borderRadius: '6px',
            padding: '10px 16px',
          },
          success: {
            iconTheme: {
              primary: '#ff3f6c',
              secondary: '#ffffff',
            },
          },
        }}
      />
    </BrowserRouter>
  )
}
