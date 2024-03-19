import React from 'react'
import "./Posts.css"
import { HandThumbsUp, StarFill } from 'react-bootstrap-icons'

const PostCard = () => {
  return (
    <div className='post-card'>
     <div className='post-img'><img src='https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=1430'/> </div>
     <div className='post-text'>
     <h2><span className='post-icon'><StarFill/> </span> Aramıza Yeni Bir Üye Katıldı!</h2>    
     <p>EchoPerks ailesine katılan Mark Musk'a hoş geldin der, başarılar dileriz.</p>
     </div>

     <div className='post-buttons'>
     <span className='post-button'>16 <HandThumbsUp/> </span>
     </div>
    </div>
  )
}

export default PostCard
