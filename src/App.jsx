import './App.css'
import {BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Snowfall from 'react-snowfall'
import Home from './assets/Pages/Home/Home'
import Aboutus from './assets/Pages/Aboutus/Aboutus'
import Contact from './assets/Pages/Contact/Contact'
import Events from './assets/Pages/Events/Events'
import People from './assets/Components/People/People'
import Login from './assets/Pages/Login/Login'
import Dashboard from './assets/Pages/Dashboard/Dashboard'

function App() {

  return (
    <>
      <Snowfall
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          pointerEvents: 'none',
        }}
      />
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/aboutus' element={<Aboutus/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
          <Route path='/events' element={<Events/>}></Route>
          <Route path='/people' element={<People/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/dashboard' element={<Dashboard/>}></Route>
        </Routes>
      </Router>
       <Analytics />
      <SpeedInsights />
        </>
  )
}

export default App
