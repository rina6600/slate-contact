import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// アプリ全体の見た目と機能を持つ App コンポーネントを、root 要素に描画する
ReactDOM.createRoot(document.getElementById('root')!).render(
  // 開発中に問題を見つけやすくするための StrictMode
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
