import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './ContextAPI/ContextShare.jsx'
import RouteGuard from './ContextAPI/RouteGuard.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="227689135336-7fqmlunusht28td53h0dav7rkhujo1sh.apps.googleusercontent.com">
        <ContextShare>
          <RouteGuard>
            <App />
          </RouteGuard>
        </ContextShare>
      </GoogleOAuthProvider>
      
    </BrowserRouter>
  </StrictMode>
)
