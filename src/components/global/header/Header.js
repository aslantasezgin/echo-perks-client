"use client";
import React, { useEffect, useRef, useState } from "react";
import "./Header.css";
import {
  BoxArrowInRight,
  CaretDownFill,
  CashCoin,
  CurrencyExchange,
  GiftFill,
  Search,
} from "react-bootstrap-icons";
import { Form } from "react-bootstrap";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Header = () => {
  const pathname = usePathname();

  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropdownOpen(!isDropdownOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className="header">
      {pathname == "/" ? (
        <div className="search-box">
          <Search className="search-icon" />

          <Form.Control type="text" placeholder="Search anything..." />
        </div>
      ) : (
        ""
      )}

      <div className="wallet">
        <span className="wallet-icon">
          <CurrencyExchange />
        </span>{" "}
        1010 <span className="point-icon">P </span>{" "}
      </div>

      <div className="profile-dropdown" ref={dropdownRef} onClick={toggleDropdown}>
      <img
        className="profile-img"
        src="https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=1430"
        alt=""
      />
      {/* <span className='profile-name'>Mark Musk</span> */}
      <CaretDownFill className="profile-show"  />

      <ul className={`profile-links ${isDropdownOpen ? 'open' : ''}`}>
        <li className="profile-link"><Link href="/profile">Profile</Link></li>
        <li className="profile-link"><Link href="/">Logout</Link></li>
      </ul>
    </div>

       <div className="logout">
        <span className="logout-btn">
          <BoxArrowInRight />
        </span>
      </div> 
    </div>
  );
};

export default Header;
