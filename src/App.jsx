
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import Discount from './pages/Discount'
import PageNotFound from './pages/PageNotFound'

function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/discount' element={<Discount/>}/>
                <Route path='*' element={<PageNotFound/>}/>

      </Routes>
      <Footer/>
    </>
  )
}

export default App
