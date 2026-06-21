
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import appRoute from './routes/app.route.jsx'
import store from './app.store.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={appRoute}>
      <App />
    </RouterProvider>
  </Provider>

)
