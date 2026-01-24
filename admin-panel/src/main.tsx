import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { AdminLayout } from './components/layout/AdminLayout'
import { Dashboard } from './pages/dashboard/Dashboard'
import { DeviceList } from './pages/devices/DeviceList'
import { UserList } from './pages/users/UserList'

const router = createBrowserRouter([
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/devices",
        element: <DeviceList />,
      },
      {
        path: "/users",
        element: <UserList />,
      },
      {
        path: "/settings",
        element: <div className="text-slate-500">Settings Page (Coming Soon)</div>,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
