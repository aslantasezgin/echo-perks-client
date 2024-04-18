"use client"
import React, { useEffect, useState } from 'react'
import "./Posts.css"
import PostCard from './PostCard'
import { getAllPosts } from '@/services/posts'



const Posts = () => {
  const [postCards, setPostCards] = useState([])

  const getPosts = async () => {
    const data = await getAllPosts();
    if (data.isSuccess == true) {
      setPostCards(data.posts);
    }
  };

  useEffect(() => {
   getPosts()
  }, [])

  return (
    <div className='posts'>
      {postCards.map((item) => {
        return(
          <PostCard img={item.img} title={item.title} content={item.content} likes={item.likes} userId={item.user}/>

        )
      })}

    </div>
  )
}

export default Posts
