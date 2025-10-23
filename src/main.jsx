import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


// import the Provider and store
import {Provider} from 'react-redux'
import { store } from './redux/store.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Give Redux store access to the whole app */}
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,
)
