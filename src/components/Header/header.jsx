  // import React from 'react'
  // import './header.css'
  // import { Link } from 'react-router-dom'

  // const Header = () => {
  //   return (
  //     <header className='nav'>
  //       <div className='logo'>
  //         <h1><Link to="/">FreshLay</Link></h1>
  //       </div>
  //       <div className="menu">
  //         <ul>
  //             <li><Link to="/">Home</Link></li>
  //             <li>Fresh Food</li>
  //             <li><Link to="/shop">Shop</Link></li>
  //             <li><Link to="/about">About</Link></li>
  //             <li>Blog</li>
  //         </ul>
  //       </div>
  //       <div className="icon">
  //         <i className="fa-solid fa-magnifying-glass"></i>
  //         <i className="fa-regular fa-user"></i>
  //         <i className="fa-solid fa-bag-shopping"><sup>3</sup></i>
  //       </div>
  //       <div className="menuBar">
  //         <i class="fa-solid fa-bars"></i>
  //       </div>
  //     </header>
  //   )
  // }

  // export default Header 




  import React, { useState } from 'react'
import './header.css'
import { Link } from 'react-router-dom'

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className='nav'>
      <div className='logo'>
        <h1><Link to="/">FreshBay</Link></h1>
      </div>

      {/* menu */}
      <div className={`menu ${menuOpen ? 'active' : ''}`}>
        <ul>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li>Fresh Food</li>
          <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li>Blog</li>
        </ul>
      </div>

      <div className="icon">
        <i className="fa-solid fa-magnifying-glass"></i>
        <i className="fa-regular fa-user"></i>
        <i className="fa-solid fa-bag-shopping"><sup>3</sup></i>
      </div>

      {/* hamburger */}
      <div className="menuBar" onClick={() => setMenuOpen(!menuOpen)}>
        <i className="fa-solid fa-bars"></i>
      </div>
    </header>
  )
}

export default Header
