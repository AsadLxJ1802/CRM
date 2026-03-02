import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie'
import {   QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './store/store.tsx'
import { Toaster } from 'react-hot-toast'
import { GlabalContext } from './context/Context.tsx'
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
<BrowserRouter>
  <CookiesProvider>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <Toaster position='top-center' reverseOrder={false}/>
        <GlabalContext>
          <App />
        </GlabalContext>
      </Provider>
    </QueryClientProvider>
  </CookiesProvider>
</BrowserRouter>
)
