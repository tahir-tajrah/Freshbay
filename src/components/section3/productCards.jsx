import React from 'react'
import Cards from './cards'
import './cards.css'
import item1 from '../../assets/item1.png'
import item2 from '../../assets/item2.png'
import item3 from '../../assets/item3.png'
import item4 from '../../assets/item4.png'
import item5 from '../../assets/item5.png'
import item6 from '../../assets/item6.png'
import item7 from '../../assets/item7.png'
import item8 from '../../assets/item8.png'

const arr = [
        {id: 1, image: item1, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 2, image: item2, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 3, image: item3, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 4, image: item4, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 5, image: item5, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 6, image: item6, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 7, image: item7, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
        {id: 8, image: item8, title: 'COLOURFUL PRINTED SCARF', price: '$85.00' },
]

const ProductCards = () => {
  return (
      <div className="productCards">
        {arr.map((products) => {
            return <Cards 
                id = {products.id}
                image = {products.image}
                title = {products.title}
                price = {products.price}
            />
        })}
      </div>
  )
}

export default ProductCards
