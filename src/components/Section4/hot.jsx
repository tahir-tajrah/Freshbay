import React from 'react'
import "./hot.css" 
import { Link } from 'react-router-dom'

const Hot = () => {
  return (
        <div className="hot-main">
            <div className="innerhot">
              <h2>HOT MENU</h2>
              <h1>ELAD APELSIN & FLADER</h1>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis ad nemo blanditiis nesciunt libero rem</p>
              <Link to="/shop" className='Orderbtn'><button>ORDER NOW</button></Link>
            </div>
            <div class="modal">

            </div>
        </div>
  )
}

export default Hot