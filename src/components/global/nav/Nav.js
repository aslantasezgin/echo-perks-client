"use client"
import Link from 'next/link'
import React from 'react'
import "./Nav.css"
import { AppIndicator, BagCheck, Calendar2Range, CartPlus, CartPlusFill, ClipboardCheck, ClipboardData, FileBarGraph, Gift, GiftFill, House, Newspaper, People, PersonLinesFill, Shop, Sliders, Sliders2 } from 'react-bootstrap-icons'
import { usePathname } from 'next/navigation';

const Nav = () => {

  const pathname = usePathname()


  

  return (
    <div className='nav' >
     <ul>
     <label className='nav-label'><span className='label-icon'><House/> </span> Home</label>
     <li className={pathname == "/" ? "active" : ""}><span className='nav-icon'><Calendar2Range/> </span> <Link href={"/"}>Timeline</Link></li>
     <li  className={pathname == "/news" ? "active" : ""}><span className='nav-icon'><Newspaper/> </span> <Link href={"/news"}>Announcements</Link></li>

     <label className='nav-label'><span className='label-icon'><PersonLinesFill/> </span> Users</label>
     <li className={pathname == "/users" ? "active" : ""}><span className='nav-icon'><People/></span> <Link href={"/users"}>Users</Link></li>


     <label className='nav-label'><span className='label-icon'><ClipboardData/> </span> Activites</label>
     <li className={pathname == "/tasks" ? "active" : ""}><span className='nav-icon'><ClipboardCheck/> </span> <Link href={"/tasks"}>Tasks</Link></li>
     <li className={pathname == "/activity" ? "active" : ""}><span className='nav-icon'><FileBarGraph/> </span> <Link href={"/activity"}>Activity</Link></li>
     <li  className={pathname == "/notifications" ? "active" : ""}><span className='nav-icon'><AppIndicator/> </span> <Link href={"/notifications"}>Notifications</Link></li>
     <li  className={pathname == "/orders" ? "active" : ""}><span className='nav-icon'><BagCheck/> </span> <Link href={"/orders"}>Orders</Link></li>

     <label className='nav-label'><span className='label-icon'><GiftFill/> </span> Rewards</label>
     <li className={pathname == "/rewards" ? "active" : ""} ><span className='nav-icon'><Shop/> </span> <Link href={"/rewards"}>Rewards</Link></li>
     <li className={pathname == "/rewards-management" ? "active" : ""} ><span className='nav-icon'><Gift/> </span> <Link href={"/rewards-management"}>Rewards Management</Link></li>

     <label className='nav-label'><span className='label-icon'><Sliders/> </span> Settings</label>
     <li className={pathname == "/teams" ? "active" : ""} ><span className='nav-icon'><Sliders2/> </span> <Link href={"/teams"}>Teams</Link></li>

     </ul>

     
    </div>
  )
}
 
export default Nav
