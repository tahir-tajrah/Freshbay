import React from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrolltoTop = () => {

    const Location = useLocation();

    useEffect(() =>{
        window.scrollTo({top: 0, behavior: "smooth" });
    }, [Location.pathname]);


  return null;
}

export default ScrolltoTop
