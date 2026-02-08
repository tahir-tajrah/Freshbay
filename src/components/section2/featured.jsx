import React from 'react'
import "./featured.css"

const Featured = () => {
  return (
    <div className ="featured">
      <div className="product">
       <p className='side-border'>FEATURED PRODUCTS</p>
      </div>
      <div className="button">
        <p>MEAT</p>
        <p>FISH & SEAFOOD</p>
        <p>VEGETABLE & SIDE DISHES</p>
        <p className='line'>BREAD & DAIRY</p>
        <i class="fa-solid fa-bars"></i>
        <button>SHOW ALL ITEMS</button>
      </div>
    </div>
  )
}

export default Featured