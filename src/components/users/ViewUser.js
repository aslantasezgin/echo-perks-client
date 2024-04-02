"use client"
import React, { useEffect, useState } from "react";
import MainModal from "../global/modal/MainModal";
import { Calendar2CheckFill, CardHeading, EnvelopeFill, Phone } from "react-bootstrap-icons";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import UserStatistics from "./viewUserPartials/UserStatistics";
import UserPointHistory from "./viewUserPartials/UserPointHistory";
import { getUserDetail } from "@/services/user";
import { formatDate } from "@/helpers/formatDate";
import { getUserPointHistory } from "@/services/point";

const ViewUser = (props) => {

    const [user, setUser] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [pointHistory, setPointHistory] = useState([])

    const getUser = async (id) => {
      setIsLoading(true);
      const data = await getUserDetail(id);
      if (data.isSuccess == true) {
        setUser(data.user);
        setIsLoading(false);
      }
    };

    const getPointHistory = async(id) => {
      const data = await getUserPointHistory(id);
      if (data.isSuccess == true) {
        setPointHistory(data.userPointHistory);
      }
    }
     
  
    useEffect(() => {
      if (props.show && props.userId) {
        getUser(props.userId);
        getPointHistory(props.userId)
      }
    }, [props.show, props.userId]);

  return (
    <MainModal {...props} buttonText={"Close"}>
    <div className="user-profile">

    <div className="user-profile-infos">
     <div className="user-profile-img">
      <img src={user.img}/>
     </div>   
     <div className="user-profile-short-infos">
       <ul>
      <li><span className="user-profile-short-icon"><Phone/> </span> {user.phoneNumber} </li>
      <li><span className="user-profile-short-icon"><CardHeading/> </span> {user.positionName} </li>  
      <li><span className="user-profile-short-icon"><EnvelopeFill/> </span> {user.email} </li>  
      <li><span className="user-profile-short-icon"><Calendar2CheckFill/> </span> {formatDate(user.birthday)}</li>  
      </ul> 
     </div>
    </div>


    <div className="user-profile-content">

      <Tabs
      defaultActiveKey="statistics"
       >
      
      <Tab eventKey="statistics" title="Statistics">
      <UserStatistics/>
      </Tab>

      <Tab eventKey="pointHistory" title="Point History">
        <UserPointHistory pointHistory={pointHistory}/>
      </Tab>

    </Tabs>
    </div>
    </div>
    </MainModal>
  );
};

export default ViewUser;
