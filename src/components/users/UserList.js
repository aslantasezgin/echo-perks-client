"use client";
import React, { useState } from "react";
import "./Users.css";
import MainTable from "../global/table/MainTable";
import { Coin, Eye, PencilSquare, PersonFillSlash, PlusCircleFill } from "react-bootstrap-icons";
import AddUser from "./AddUser";
import SetUser from "./SetUser";
import ViewUser from "./ViewUser";
import AddPoint from "./AddPoint";
import Swal from 'sweetalert2';
import UsersData from "../../dummy/users.json"



const UserList = () => {

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const [userShow, setUserShow] = useState(false)
  const handleUserClose = () => setUserShow(false)
  const handleUserShow = () =>  setUserShow(true)

  const [pointShow, setPointShow] = useState(false)
  const handlePointClose = () => setPointShow(false)
  const handlePointShow = () =>  setPointShow(true)
 
  const users =  UsersData
  
  const columns = [
    {
      dataField: "profileIMG",
      text: "",
      formatter: (cellContent, row) => (
        <img
          src={cellContent}
          alt={`Profile of ${row.Fullname}`}
          style={{ width: "50px", height: "50px" }}
        />
      ),
      searchable: false,
    },
    {
      dataField: "Fullname",
      text: "Fullname",
      searchable: true,
    },
    {
      dataField: "Position",
      text: "Position",
      searchable: false,
    },
    {
      dataField: "DateOfEntry",
      text: "Date Of Entry",
      searchable: false,
    },
    {
      dataField: "Age",
      text: "Age",
      searchable: false,
    },
    {
      dataField: "Gender",
      text: "Gender",
      searchable: false,
    },
    {
      dataField: "BirthdayYear",
      text: "Birthday",
      searchable: false,
    },
    {
      dataField: "Point",
      text: "Point",
      searchable: false,
    },
  
    {
      dataField: "actions",
      text: "Actions",
      formatter: (cellContent, row) => (
        <div className="row-buttons">
          <button className="edit-row" onClick={handleUserShow}>
            <Eye />
          </button>
          <button className="edit-row"  onClick={handleEditShow}>
            <PencilSquare />
          </button>
          <button className="edit-row" onClick={handlePointShow}>
            <Coin />
          </button>
          <button className="delete-row" onClick={passiveUser}>
            <PersonFillSlash />
          </button>
  
        </div>
      ),
      searchable: false,
    },
  ];
  
  const  passiveUser = () => {
    Swal.fire({
        title: 'Are You Sure?',
        text: "You are deactivating the user",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText:"Cancel",
        confirmButtonText: 'Yes'
      }).then((result) => {
  
        if (result.isConfirmed) {
          Swal.close();
    
        }
      })
    }    

  return (
    <div className="users">
      <button className="create-btn"  onClick={handleShow}><span className="create-btn-icon"><PlusCircleFill/></span>Add New User</button>
      <AddUser show={show} onHide={() => handleClose()} modalTitle="Add New User"/>
      <SetUser show={editShow} onHide={() => handleEditClose()}  modalTitle="Set User"/>
      <ViewUser show={userShow} onHide={() => handleUserClose()} modalTitle="Sezgin Aslantaş"/> 
      <AddPoint show={pointShow} onHide={() => handlePointClose()} modalTitle="Manuel Point"/>
      <MainTable sizePerPage={5} data={users} columns={columns} />
    </div>
  );
};

export default UserList;
