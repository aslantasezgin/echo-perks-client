"use client";
import React, { useEffect, useState } from "react";
import "../Rewards.css";
import MainTable from "../../global/table/MainTable";
import {
  Coin,
  Eye,
  PencilSquare,
  PersonFillSlash,
  PlusCircleFill,
  Trash,
} from "react-bootstrap-icons";

import Swal from "sweetalert2";
import BaseLoader from "../../loader/baseLoader";
import { formatDate } from "@/helpers/formatDate";
import { toast } from "react-toastify";
import { deleteReward, getAllRewards } from "@/services/rewards";
import AddReward from "./AddReward";
import SetReward from "./SetReward";

const RewardList = () => {
  const [rewardList, setRewardList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [rewardId, setRewardId] = useState();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const defaultImg =
    "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg";

  const columns = [
    {
      dataField: "img",
      text: "",
      formatter: (cellContent, row) => (
        <img
          src={cellContent || defaultImg}
          alt={`Profile of ${row.Fullname}`}
          style={{ width: "50px", height: "50px" }}
        />
      ),
      searchable: false,
    },
    {
      dataField: "title",
      text: "Title",
      searchable: true,
    },
    {
      dataField: "description",
      text: "Description",
      searchable: false,
    },
    {
      dataField: "quantity",
      text: "Quantity",
      searchable: false,
    },
    {
      dataField: "price",
      text: "Price",
      searchable: false,
    },
    {
      dataField: "createdAt",
      text: "Create Date",
      searchable: false,
      formatter: (cellContent, row) => formatDate(cellContent),
    },

    {
      dataField: "actions",
      text: "Actions",
      formatter: (cellContent, row) => (
        <div className="row-buttons">
          <button
            className="edit-row"
            onClick={() => {
              setRewardId(row._id);
              handleEditShow();
            }}
          >
            <PencilSquare />
          </button>

          <button
            className="delete-row"
            onClick={() => {
              passiveReward(row._id);
            }}
          >
            <Trash />
          </button>
        </div>
      ),
      searchable: false,
    },
  ];

  const setPassiveReward = async (id) => {
    try {
      const result = await deleteReward(id);
      setIsLoading(true);
      if (result.isSuccess) {
        toast.success(result.message);
        getRewards();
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

  const passiveReward = (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are deleting the reward",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await setPassiveReward(id);
        } catch (error) {
          console.error(error);
          toast.error("An error occurred while deleting the reward.");
        }
      }
    });
  };

  //getRewards
  const getRewards = async () => {
    setIsLoading(true);
    const data = await getAllRewards();
    if (data.isSuccess == true) {
      setRewardList(data.rewards);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getRewards();
  }, []);

  return (
    <div className="reward-list">
      {isLoading ? <BaseLoader /> : ""}

      <button className="create-btn" onClick={handleShow}>
        <span className="create-btn-icon">
          <PlusCircleFill />
        </span>
        Add New Reward
      </button>

      <AddReward
        show={show}
        onHide={() => handleClose()}
        modalTitle="Add New User"
        getRewards={getRewards}
      />

      <SetReward
        show={editShow}
        onHide={() => handleEditClose()}
        modalTitle="Set Reward"
        getRewards={getRewards}
        rewardId={rewardId}
      />

      <MainTable
        key={"_id"}
        sizePerPage={10}
        data={rewardList}
        columns={columns}
      />
    </div>
  );
};

export default RewardList;
