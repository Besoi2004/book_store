import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import router from './routers/router.jsx'
import { RouterProvider } from 'react-router-dom'
import 'sweetalert2/dist/sweetalert2.min.css'

import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { AuthProvide } from './context/AuthContext'
import axios from 'axios'
import getAuthToken from './utils/getAuthToken'
import getBaseURL from './utils/baseURL'

// Every axios call to our own API carries the caller's token unless it set its own.
axios.interceptors.request.use(async (config) => {
  if (config.url?.startsWith(getBaseURL()) && !config.headers.Authorization) {
    const token = await getAuthToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AuthProvide>
      <RouterProvider router={router} />
    </AuthProvide>
  </Provider>
)
