import React from 'react'
import './blog.css'

const Blog = (props) => {
  return (
    <div className='blog'>
          <img src={props.image} alt="Plate ON Table"></img>
          <h3>{props.title}</h3>
          <div className="nasir">
            <p>{props.fName}</p>
            <p>{props.comments}</p>
          </div>
          <h4>READMORE</h4>
    </div>
  )
}

export default Blog
