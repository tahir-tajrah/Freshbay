import React from 'react'
import Image1 from '../../assets/about-img-1.jpg'
import Image2 from '../../assets/about-img-2.jpg'
import Image3 from '../../assets/about-img-3.jpg'
import Aboutsec2 from './aboutsec2'
import './aboutsec2.css'


const Aboutarr = [
    {image: Image1, title: "Strategy and Timing", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ut ullamcorper leo, eget euismod orci. Cum sociis natoque penatibus et magnis dis montes."},
    {image: Image2, title: "Leaders Of Tomorrow", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ut ullamcorper leo, eget euismod orci. Cum sociis natoque penatibus et magnis dis montes."},
    {image: Image3, title: "Brand - Centered Buying", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ut ullamcorper leo, eget euismod orci. Cum sociis natoque penatibus et magnis dis montes."}
]

const aboutsec2Main = () => {
  return (
    <div className='aboutsecMain'>
      <h1>Who Are We</h1>
      <hr />
      <h2>Everything You Want to Know</h2>
      <div className="whoweareGrid">
        {Aboutarr.map((aboutInfo) =>{
            return <Aboutsec2 
                image = {aboutInfo.image}
                title = {aboutInfo.title}
                desc = {aboutInfo.desc}
            />
        })}
      </div>
    </div>
  )
}

export default aboutsec2Main
