import React from 'react'
import "./Posts.css"
import { HandThumbsUp, StarFill } from 'react-bootstrap-icons'

const PostCard = (props) => {
  return (
    <div className='post-card'>
     <div className='post-img'><img src={props.img}/> </div>
     <div className='post-text'>
     <h2><span className='post-icon'><StarFill/> </span> {props.title}</h2>    
     <p>{props.content}</p>
     </div>

     <div className='post-buttons'>
     <span className='post-button'>{props.likes} <HandThumbsUp/> </span>
     </div>
    </div>
  )
}

export default PostCard
