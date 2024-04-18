"use client";
import React, { useEffect, useState } from "react";
import MainTable from "../../global/table/MainTable";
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
import { deleteTeam } from "@/services/teams";
import { toast } from "react-toastify";
import BaseLoader from "../../loader/baseLoader";
import "./SettingsContainer.css"

const TeamsSettings = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [editShow, setEditShow] = useState(false);
  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);
  const [isLoading, setIsLoading] = useState(false);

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
          <button className="delete-row" onClick={() => {
            deleteTeamSwal(row._id)
          }}>
            <DashCircle />
          </button>
        </div>
      ),
      searchable: false,
    },
  ];

  const handleDeleteTeam = async (id) => {
    try {
      const result = await deleteTeam(id);
      setIsLoading(true)
      if (result.isSuccess) {
        toast.success(result.message);
        getTeams()
        setIsLoading(false)
        Swal.close();
  
      } else {
        toast.error(result.message);
        setIsLoading(false)
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while deleting the team.");
      setIsLoading(false)

    }
  };
  


  const deleteTeamSwal = (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are deleting the team",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await handleDeleteTeam(id);
        } catch (error) {
          console.error(error);
          toast.error("An error occurred while deactivating the user.");
        }
      }
    });
  };

  return (
    <>
        <div className='settings-container'>
        {isLoading ? <BaseLoader /> : ""}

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
