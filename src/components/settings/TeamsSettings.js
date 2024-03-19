"use client"
import React, { useState } from "react";
import UsersData from "../../dummy/users.json";
import TeamsData from "../../dummy/teams.json";
import MainTable from "../global/table/MainTable";
import {
  DashCircle,
  Eye,
  PencilSquare,
  PersonFillDash,
  PlusCircleFill,
} from "react-bootstrap-icons";
import SetTeam from "./SetTeam";
import ToggleLead from "./ToggleLead";
import Swal from "sweetalert2";

const TeamsSettings = () => {

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const [leadShow, setLeadShow] = useState(false);
  const handleLeadClose = () => setLeadShow(false);
  const handleLeadShow = () => setLeadShow(true);

  const teams = TeamsData;
  const columns = [
    {
      dataField: "team_name",
      text: "Team Name",
      searchable: true,
    },
    {
      dataField: "team_lead",
      text: "Team Lead",
      searchable: false,
    },

    {
      dataField: "member_count",
      text: "Member Count",
      searchable: false,
    },

    {
      dataField: "actions",
      text: "Actions",
      formatter: (cellContent, row) => (
        <div className="row-buttons">
          <button className="edit-row" onClick={handleLeadShow} >
            <PlusCircleFill />
          </button>
          <button className="edit-row" onClick={handleEditShow}>
            <PencilSquare />
          </button>
          <button className="delete-row" onClick={deleteTeam}>
            <DashCircle />
          </button>
        </div>
      ),
      searchable: false,
    },
  ];



  const  deleteTeam = () => {
    Swal.fire({
        title: 'Are You Sure?',
        text: "You are deleting the team",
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
    <>
      <div className="teams-settings">
        <SetTeam show={editShow} onHide={() => handleEditClose()} modalTitle="Development"/>
        <ToggleLead show={leadShow} onHide={() => handleLeadClose()} modalTitle="Design"/>
        
        <MainTable sizePerPage={5} data={teams} columns={columns} />
      </div>
    </>
  );
};

export default TeamsSettings;
