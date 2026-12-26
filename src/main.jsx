import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import {Landing,Dashboard} from './Home'
import Editor from './Editor'
import './app.css'
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes>
<Route path="/" element={<Landing/>}/><Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/edit/:id" element={<Editor/>}/>
<Route path="*" element={<main className="wrap"><h1>Page not found</h1><Link className="btn" to="/">Go home</Link></main>}/>
</Routes></BrowserRouter>)
