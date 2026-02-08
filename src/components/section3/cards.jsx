import React from 'react'
import './cards.css'
import { ShoppingBag } from 'lucide-react'
import { Heart } from 'lucide-react'
import { Repeat } from 'lucide-react'

const cards = (props) => {
  return (
    <div className='card'>
      <img src={props.image} alt="" />
      <p>{props.title}</p>
      <h2>{props.price}</h2>
      <div className="iconsMain">
        <div className="cardIcons">
          <div className="ico icon-bag"><ShoppingBag strokeWidth={1.5} /></div>
          <div className="ico icon-heart"><Heart strokeWidth={1.5} /></div>
          <div className="ico icon-repeat"><Repeat strokeWidth={1.5} /></div>
        </div>
      </div>
    </div>
  )
}

export default cards
