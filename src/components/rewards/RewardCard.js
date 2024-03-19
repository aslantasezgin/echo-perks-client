import React from 'react'
import "./Rewards.css"
import Link from 'next/link'
import { Coin } from 'react-bootstrap-icons'

const RewardCard = () => {
  return (
    
    <div className='reward-card'>
    <img className='reward-img' src='https://t3.ftcdn.net/jpg/06/58/72/86/360_F_658728667_KlD2fGLVC9p6a7CcfyvyLbYZoBwGnB0m.jpg'></img>
    <div className='reward-card-text'>
    <Link href={"rewards/rewards-detail/jdfsjfsdjf"}>
    <h2>Christmas Holiday</h2>
    </Link>
    </div>

    <div className='reward-point'>
    <span className='reward-point-icon'><Coin/> </span>4300 Point
    </div>

    </div>
  )
}

export default RewardCard
