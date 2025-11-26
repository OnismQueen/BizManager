import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import './index.css'
import router from './router/index.jsx'
import {RouterProvider} from 'react-router-dom'
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
