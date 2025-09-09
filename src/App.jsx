import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import Header from './components/Header'
import PageFooter from './components/PageFooter'
import Recipies from './pages/Recipies'
import Favourite from './pages/Favourite'
import About from './pages/About'

function App() {

  return (
    <>
      <Header/>
       <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/recipies' element={<Recipies/>}/>
        <Route path='/fav' element={<Favourite/>}/>
        <Route path='/about' element={<About/>}/>
       </Routes>
      <PageFooter/>
    </>
  )
}

export default App
