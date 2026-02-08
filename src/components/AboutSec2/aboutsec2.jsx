import React from 'react'

const aboutsec2 = (props) => {
  return (
    <div className='aboutsec2'>
      <img src={props.image} alt="" />
      <h1>{props.title}</h1>
      <p>{props.desc}</p>
    </div>
  )
}

export default aboutsec2
