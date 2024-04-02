"use client";
import React, { useEffect, useState } from "react";
import "./Users.css";
import MainTable from "../global/table/MainTable";
import {
  Coin,
  Eye,
  PencilSquare,
  PersonFillSlash,
  PlusCircleFill,
} from "react-bootstrap-icons";
import AddUser from "./AddUser";
import SetUser from "./SetUser";
import ViewUser from "./ViewUser";
import AddPoint from "./AddPoint";
import Swal from "sweetalert2";
import UsersData from "../../dummy/users.json";
import { deactivateUser, getAllUsers } from "@/services/user";
import BaseLoader from "../loader/baseLoader";
import { formatDate } from "@/helpers/formatDate";
import { getGenderValue } from "@/helpers/genderTransform";
import { toast } from "react-toastify";

const UserList = () => {
  const [userList, setUserList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userId, setUserId] = useState();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const [userShow, setUserShow] = useState(false);
  const handleUserClose = () => setUserShow(false);
  const handleUserShow = () => setUserShow(true);

  const [pointShow, setPointShow] = useState(false);
  const handlePointClose = () => setPointShow(false);
  const handlePointShow = () => setPointShow(true);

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
      dataField: "fullname",
      text: "Fullname",
      searchable: true,
    },
    {
      dataField: "teamName",
      text: "Team",
      searchable: false,
    },
    {
      dataField: "positionName",
      text: "Position",
      searchable: false,
    },
    {
      dataField: "createdAt",
      text: "Date Of Entry",
      searchable: false,
      formatter: (cellContent, row) => formatDate(cellContent),
    },
    {
      dataField: "gender",
      text: "Gender",
      searchable: false,
      formatter: (cellContent, row) => getGenderValue(cellContent),
    },
    {
      dataField: "point",
      text: "Point",
      searchable: false,
    },

    {
      dataField: "actions",
      text: "Actions",
      formatter: (cellContent, row) => (
        <div className="row-buttons">
          <button
            className="edit-row"
            onClick={() => {
              handleUserShow();
              setUserId(row._id);
            }}
          >
            <Eye />
          </button>
          <button
            className="edit-row"
            onClick={() => {
              handleEditShow();
              setUserId(row._id);
            }}
          >
            <PencilSquare />
          </button>
          <button
            className="edit-row"
            onClick={() => {
              handlePointShow();
              setUserId(row._id);
            }}
          >
            <Coin />
          </button>
          <button className="delete-row" onClick={() => {
           passiveUser(row._id) 
          }}>
            <PersonFillSlash />
          </button>
        </div>
      ),
      searchable: false,
    },
  ];

const setPassiveUser = async (id) => {
  try {
    const result = await deactivateUser(id);
    setIsLoading(true)
    if (result.isSuccess) {
      toast.success(result.message);
      getUsers();
      setIsLoading(false)
      Swal.close();

    } else {
      toast.error(result.message);
      setIsLoading(false)

    }
  } catch (error) {
    console.error(error);
    toast.error("An error occurred while deactivating the user.");
  }
};

const passiveUser = (id) => {
  Swal.fire({
    title: "Are You Sure?",
    text: "You are deactivating the user",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    cancelButtonText: "Cancel",
    confirmButtonText: "Yes",
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await setPassiveUser(id);
      } catch (error) {
        console.error(error);
        toast.error("An error occurred while deactivating the user.");
      }
    }
  });
};


  //getUsers
  const getUsers = async () => {
    setIsLoading(true);
    const data = await getAllUsers();
    if (data.isSuccess == true) {
      setUserList(data.user);
      setIsLoading(false);
    } else {
      setIsLoading(false);
      Swal.fire({
        title: "Hey, Wait!",
        text: "You must be login",
        icon: "warning",
      });
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="users">
      {isLoading ? <BaseLoader /> : ""}

      <button className="create-btn" onClick={handleShow}>
        <span className="create-btn-icon">
          <PlusCircleFill />
        </span>
        Add New User
      </button>
      <AddUser
        show={show}
        onHide={() => handleClose()}
        modalTitle="Add New User"
        getUsers={getUsers}
      />
      <SetUser
        show={editShow}
        onHide={() => handleEditClose()}
        modalTitle="Set User"
        userId={userId}
        getUsers={getUsers}
      />
      <ViewUser
        show={userShow}
        onHide={() => handleUserClose()}
        userId={userId}
        getUsers={getUsers}
      />
      <AddPoint
        show={pointShow}
        onHide={() => handlePointClose()}
        modalTitle="Manuel Point"
        getUsers={getUsers}
        userId={userId}
      />
      <MainTable
        key={"_id"}
        sizePerPage={10}
        data={userList}
        columns={columns}
      />
    </div>
  );
};

export default UserList;
