import React from "react";
import MainModal from "../global/modal/MainModal";
import { Calendar2CheckFill, CardHeading, EnvelopeFill, Phone } from "react-bootstrap-icons";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import UserStatistics from "./viewUserPartials/UserStatistics";
import UserPointHistory from "./viewUserPartials/UserPointHistory";

const ViewUser = (props) => {
  return (
    <MainModal {...props} buttonText={"Close"}>
    <div className="user-profile">

    <div className="user-profile-infos">
     <div className="user-profile-img">
      <img src="https://wac-cdn.atlassian.com/dam/jcr:ba03a215-2f45-40f5-8540-b2015223c918/Max-R_Headshot%20(1).jpg?cdnVersion=1430"/>
     </div>   
     <div className="user-profile-short-infos">
       <ul>
      <li><span className="user-profile-short-icon"><Phone/> </span> +90 531 564 06 32 </li>
      <li><span className="user-profile-short-icon"><CardHeading/> </span> Frontend Developer </li>  
      <li><span className="user-profile-short-icon"><EnvelopeFill/> </span> aslantasezginn@gmail.com </li>  
      <li><span className="user-profile-short-icon"><Calendar2CheckFill/> </span> 10/10/2000</li>  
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
        <UserPointHistory/>
      </Tab>

    </Tabs>
    </div>
    </div>
    </MainModal>
  );
};

export default ViewUser;
