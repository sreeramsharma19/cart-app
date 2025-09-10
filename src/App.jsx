import { Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import View from './pages/View'
import Cart from './pages/Cart'
import WishList from './pages/WishList'
import PageNotFound from './pages/PageNotFound'
import Footer from './components/Footer'

function App() {
 

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/:id/view' element={<View/>}/>
      <Route path='/wishList' element={<WishList/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/*' element={<PageNotFound/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
