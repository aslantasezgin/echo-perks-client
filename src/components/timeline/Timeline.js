import React from 'react'
import "./Timeline.css"
import Posts from './posts/Posts'
import TopUsers from './mainInfo/MainInfo'

const Timeline = () => {
  return (
    <div className='timeline'>
    <Posts/>
    <TopUsers/>
    </div>
  )
}

export default Timeline 
