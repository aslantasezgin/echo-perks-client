"use client"
import React, { useState } from 'react'
import "./SettingsContainer.css"
import TeamsSettings from './TeamsSettings'
import { PlusCircleFill } from 'react-bootstrap-icons'
import AddTeam from './AddTeam'

const SettingsContainer = () => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

  return (
    <div className='settings-container'>
            <button className="create-btn" onClick={handleShow}>
        <span className="create-btn-icon">
          <PlusCircleFill />
        </span>
        Add New Team
      </button>
    <AddTeam show={show} onHide={() => handleClose()} modalTitle="Add New Team"/>


    <TeamsSettings/>
    </div>
  )
}

export default SettingsContainer
