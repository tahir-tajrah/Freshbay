import React from 'react'
import Header from './components/Header/header'
import Section1 from './components/section1/section1'
import Featured from './components/section2/featured'
import ProductCards from './components/section3/productCards'
import Hot from './components/Section4/hot'
import BlogMain from './components/section5/blogMain'
import Footer from './components/Footer/footer'
import Shop from './Pages/ShopPage/shop'
import About from './Pages/AboutPage/about'
import { BrowserRouter } from 'react-router-dom'
import { Route, Routes } from 'react-router-dom'
import ScrolltoTop from './components/ScrolltoTop'

const Home = () => {
    return(
    <>
      <Section1 />
      <Featured />
      <ProductCards />
      <Hot />
      <BlogMain />
    </>
)}

const App = () => {
  return (
    <div>
        <Header />
        <ScrolltoTop />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/about' element={<About />} />
        </Routes>
        <Footer />
      
    </div>
  )
}

export default App
