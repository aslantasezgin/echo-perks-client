import React from 'react'
import "./Announcements.css"
import Link from 'next/link'
import {  ChevronDoubleRight } from 'react-bootstrap-icons'

const AnnouncementCard = () => {
  return (
    <div className='announcement-card'>
    <Link href={"/news/news-detail/fdsfsdh"}>
    <div className='announcement-img'>
    <img src='https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></img>
    </div>
    <div className='announcement-text'>
    <span className='announcement-date'>08.02.2024</span>
    <h2>Yılın En İyi Ödüllendirme Sitesi: EchoPerks</h2>
    <p>Dijital dünyada giderek artan rekabet ortamında, kullanıcılara değerli ödüller sunan platformlar arasında öne çıkan RewardsHub, yılın en iyi ödüllendirme sitesi seçildi. </p>
    <span className='announcement-icon'><ChevronDoubleRight/></span>
    </div>
    </Link>
    </div>
  )
}

export default AnnouncementCard
