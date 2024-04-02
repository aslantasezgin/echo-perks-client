"use client";
import React, { useEffect, useState } from "react";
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
import { getAllTeams } from "@/services/teams";
import AddTeam from "./AddTeam";

const TeamsSettings = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const [leadShow, setLeadShow] = useState(false);
  const handleLeadClose = () => setLeadShow(false);
  const handleLeadShow = () => setLeadShow(true);
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState();
  const [leadId, setLeadId] = useState();
  const getTeams = async () => {
    const data = await getAllTeams();
    if (data.isSuccess == true) {
      console.log(data);
      setTeams(data.teams);
    }
  };

  useEffect(() => {
    getTeams();
  }, []);

  const columns = [
    {
      dataField: "teamName",
      text: "Team Name",
      searchable: true,
    },
    {
      dataField: "teamLeadFullName",
      text: "Team Lead",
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
              handleLeadShow();
              setTeamId(row._id);
              setLeadId(row.teamLeadId);
            }}
          >
            <PlusCircleFill />
          </button>
          <button className="edit-row" onClick={() => {
            handleEditShow()
            setTeamId(row._id);
          }}>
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

  const deleteTeam = () => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are deleting the team",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.close();
      }
    });
  };
  return (
    <>
        <div className='settings-container'>
            <button className="create-btn" onClick={handleShow}>
        <span className="create-btn-icon">
          <PlusCircleFill />
        </span>
        Add New Team
      </button>
      <div className="teams-settings">
        <AddTeam
          show={show}
          onHide={() => handleClose()}
          modalTitle="Add New Team"
          getTeams={getTeams}

        />

        <SetTeam
          show={editShow}
          onHide={() => handleEditClose()}
          modalTitle="Update Team"
          getTeams={getTeams}
          teamId={teamId}
        />
        <ToggleLead
          show={leadShow}
          leadId={leadId}
          setLeadId={setLeadId}
          getTeams={getTeams}
          teamId={teamId}
          onHide={() => handleLeadClose()}
          modalTitle="Add Lead"
        />

        <MainTable sizePerPage={5} data={teams} columns={columns} />
      </div>
      </div>

    </>
  );
};

export default TeamsSettings;
