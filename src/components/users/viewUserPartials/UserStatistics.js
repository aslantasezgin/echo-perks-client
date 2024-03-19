import React from 'react'
import "./UserPartials.css"
import UserTaskChart from "../../charts/UserTaskChart";
import UserPointChart from "../../charts/UserPointChart";

const UserStatistics = () => {
  return (
    <div className="user-profile-statistics">
    <UserTaskChart/>
    <UserPointChart/>
    <UserPointChart/>
    </div>
  )
}

export default UserStatistics
