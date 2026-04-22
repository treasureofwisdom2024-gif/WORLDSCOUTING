import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css' // هذا السطر هو المسؤول عن تفعيل الألوان والتنسيقات

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)