// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import './index.css'
import { router } from './routes/Approutes.tsx'

createRoot(document.getElementById('root')!).render(
  <>
        <RouterProvider router={router}/>
  </>,
)