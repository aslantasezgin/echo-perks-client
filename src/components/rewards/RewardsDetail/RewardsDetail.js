"use client"
import React, { useEffect, useState } from "react";
import "./RewardsDetail.css"
import { BasketFill } from "react-bootstrap-icons";
import { getRewardDetailBySlug } from "@/services/rewards";
import { usePathname } from "next/navigation";
const RewardsDetail = () => {

  const [rewardDetail, setRewardDetail] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const path = usePathname();




  const getReward = async (slug) => {
    setIsLoading(true);
    const data = await getRewardDetailBySlug(slug);
    if (data.isSuccess == true) {
      setRewardDetail(data.rewards);
      console.log(data.rewards)
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const slug = path.split('/').pop();
    getReward(slug)
  }, []);


  return (
    <div className="rewards-detail">
      <div className="rewards-img">
        <img src={rewardDetail.img}></img>
        {/* <div className="rewards-dates">
        <span className="rewards-date">Start Date: <b>26.10.21</b></span>
        <span className="rewards-date">Last Date: <b>26.10.21</b></span>
        </div> */}

        <div className="rewards-buy">
        <span className="rewards-point"><b>{rewardDetail.price}</b> Point</span>
        <button className="create-btn"><span><BasketFill/></span>BUY</button>
        </div>

      </div>
      <div className="rewards-description">
        <h2>{rewardDetail.title}</h2>
        <p>{rewardDetail.description}</p>
      </div>
    </div>
  );
};

export default RewardsDetail;
