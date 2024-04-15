import React from 'react'
import "./NotFound.css"
const NotFound = () => {
    const imgURL =
    "/img/notFound.webp";

  return (
    <div className="nothing-area">
    <img className="nothing-img" src={imgURL}></img>
    <h2 className="nothing-text">There's nothing to see here.</h2>
    </div>
  )
}

export default NotFound
