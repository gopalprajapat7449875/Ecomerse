import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'react-responsive-pagination/themes/classic-light-dark.css';

import Header from '../public/common/Header.jsx'
import Footer from '../public/common/Footer.jsx'
import { BrowserRouter } from 'react-router-dom'
import ContextFile from '../public/common/comoncontext/ContextFile.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ContextFile>
      <Header />
      <App />
      <Footer />
    </ContextFile>
  </BrowserRouter>

)
