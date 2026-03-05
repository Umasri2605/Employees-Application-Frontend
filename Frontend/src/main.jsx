import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './features/auth/Login.jsx'
import Employees from './features/employee/Employees.jsx'
const router=createBrowserRouter([
  {
    path:"/",
    element:<App></App>,
    children:[
      {
        path:"/",
        element:<Login></Login>
      },
      {
        path:"/employees",
        element:<Employees></Employees>
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}>
           <App />

  </RouterProvider>
)
