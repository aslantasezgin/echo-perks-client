"use client"
import React, { useEffect, useState } from 'react'
import "./Rewards.css"
import Link from 'next/link'
import { Coin } from 'react-bootstrap-icons'
import { getAllRewards } from '@/services/rewards'
import Skeleton from 'react-loading-skeleton'
import BaseLoader from '../loader/baseLoader'

const RewardCard = () => {

    const [rewards, setRewards] = useState([])
    const [isLoading, setIsLoading] = useState(false);

    const getRewards = async () => {
      setIsLoading(true);
      const data = await getAllRewards();
      if (data.isSuccess == true) {
        setRewards(data.rewards);
        console.log(data.rewards)
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    };
  
    useEffect(() => {
      getRewards();
    }, []);

  return (
    <>
      {isLoading ? <BaseLoader /> : ""}


    {rewards.map((item,index) => {
      return(
        <div className='reward-card' key={index}>
        <img className='reward-img' src={item.img}></img>
        <div className='reward-card-text'>
        <Link href={"rewards/rewards-detail/" + item.slug}>
        <h2>{item.title}</h2>
        </Link>
        </div>
    
        <div className='reward-point'>
        <span className='reward-point-icon'><Coin/> </span>{item.price} Point
        </div>
    
        </div>
      ) || <Skeleton/>
    })}
    
    </>

  )
}

export default RewardCard
