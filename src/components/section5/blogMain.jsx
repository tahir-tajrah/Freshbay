import React from 'react'
import './blog.css'
import Blog from './blog'
import Deal1 from '../../assets/deal1.jpg'
import Deal2 from '../../assets/deal2.jpg'

const blogArr = [
    {image: Deal2, title: 'FRESH FOOD FOR YOUR LIFE', fName: 'Mudassir Nazir', comments: '18 Comments'},
    {image: Deal1, title: 'FRESH FOOD FOR YOUR LIFE', fName: 'Mudassir Nazir', comments: '100 Comments'}
]

const blogMain = () => {
  return (
    <div className='blogMain'>
      <h2>FROM OUR BLOG</h2>
      <div className="left-right">
        {blogArr.map((blogInfo) => {
            return <Blog 
                image = {blogInfo.image}
                title = {blogInfo.title}
                fName = {blogInfo.fName}
                comments = {blogInfo.comments}
            />
        })}
      </div>
    </div>
  )
}

export default blogMain
