"use client"
import React, { useEffect, useState } from "react";
import "./RewardsDetail.css"
import { BasketFill } from "react-bootstrap-icons";
import { earnReward, getRewardDetailBySlug } from "@/services/rewards";
import { usePathname } from "next/navigation";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import BaseLoader from "@/components/loader/baseLoader";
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

  const setBuyReward = async (id) => {
    try {
      setIsLoading(true);
      const result = await earnReward(id);
      if (result.isSuccess) {
        toast.success(result.message);
        setIsLoading(false);
        Swal.close();
      } else {
          toast.error(result.message);
        setIsLoading(false);
        Swal.close();
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while deleting the reward.");
    }
  };

  const buyReward = (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are buying the reward",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await setBuyReward(id);
        } catch (error) {
          console.error(error);
          toast.error("An error occurred while buying the reward.");
        }
      }
    });
  };


  return (
    <div className="rewards-detail">
   {isLoading ? <BaseLoader /> : ""}

      <div className="rewards-img">
        <img src={rewardDetail.img}></img>
        {/* <div className="rewards-dates">
        <span className="rewards-date">Start Date: <b>26.10.21</b></span>
        <span className="rewards-date">Last Date: <b>26.10.21</b></span>
        </div> */}

        <div className="rewards-buy">
        <span className="rewards-point"><b>{rewardDetail.price}</b> Point</span>
        <button className="create-btn" onClick={() => {
          buyReward(rewardDetail._id)
        }}><span><BasketFill/></span>BUY</button>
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
