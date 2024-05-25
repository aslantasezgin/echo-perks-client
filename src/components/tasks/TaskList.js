"use client";
import React, { useEffect, useState } from "react";
import "./Tasks.css";
import MainTable from "../global/table/MainTable";
import {
  Coin,
  Eye,
  Funnel,
  PencilSquare,
  PersonFillSlash,
  PlusCircleFill,
  Trash,
} from "react-bootstrap-icons";
import filterFactory, {
  dateFilter,
  Comparator,
} from "react-bootstrap-table2-filter";
import TaskStatistics from "./TaskStatistics";
import AddTask from "./AddTask";
import ViewTask from "./ViewTask/ViewTask";

import Swal from "sweetalert2";
import { getAllTasks } from "@/services/tasks";
import { formatDate } from "@/helpers/formatDate";

const TaskList = () => {
  const [showStartDateFilter, setShowStartDateFilter] = useState(false);
  const [showEndDateFilter, setShowEndDateFilter] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [taskId, setTaskId] = useState();
  const [pendingTaskCount, setPendingTaskCount] = useState(0)
  const [totalTaskCount, setTotalTaskCount] = useState(0)
  const [completedTaskCount, setCompletedTaskCount] = useState(0)
  const [inProcessTaskCount, setInProcessTaskCount] = useState(0)
  const [overdueTaskCount, setOverDueTaskCount] = useState(0)
  const [readyTaskCount, setReadyTaskCount] = useState(0)

  const toggleStartDateFilter = () => {
    setShowStartDateFilter(!showStartDateFilter);
  };

  const toggleEndDateFilter = () => {
    setShowEndDateFilter(!showEndDateFilter);
  };

  const customDateComparator = (filterDate, cell, filter) => {
    const filterDateObj = new Date(filterDate);
    const cellDateObj = new Date(cell);

    if (filter === "task_start_date") {
      return startDateComparator === ">"
        ? cellDateObj > filterDateObj
        : cellDateObj < filterDateObj;
    } else if (filter === "task_end_date") {
      return endDateComparator === ">"
        ? cellDateObj > filterDateObj
        : cellDateObj < filterDateObj;
    }

    return false;
  };

  //getTasks
  const getTasks = async () => {
    const data = await getAllTasks();
    if (data.isSuccess == true) {
      setTasks(data.tasks);

    }
  };



  useEffect(() => {
    getTasks();
  }, []);

  const columns = [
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
      dataField: "userFullname",
      text: "Person",
      searchable: false,
    },
    {
      dataField: "startDate",
      text: (
        <>
          <span>Start Date</span>
          <button onClick={toggleStartDateFilter} className="filter-icon">
            <Funnel />
          </button>
        </>
      ),
      searchable: false,
      filter: dateFilter({
        comparator: customDateComparator,
        style: showStartDateFilter ? {} : { display: "none" },
        defaultValue: { comparator: Comparator.GT },
      }),
      formatter: (cellContent, row) => formatDate(cellContent),

    },
    {
      dataField: "endDate",
      text: (
        <>
          <span>End Date</span>
          <button onClick={toggleEndDateFilter} className="filter-icon">
            <Funnel />
          </button>
        </>
      ),
      searchable: false,
      filter: dateFilter({
        comparator: customDateComparator,
        style: showEndDateFilter ? {} : { display: "none" },
        defaultValue: { comparator: Comparator.LT },
      }),
      formatter: (cellContent, row) => formatDate(cellContent),

    },

    {
      dataField: "point",
      text: "Point",
      searchable: false,
    },
    {
      dataField: "taskStatus",
      text: "Statu",
      searchable: false,
      formatter: (cellContent, row) => {
        if (cellContent == 0) {
          return <div className="task-btn pending">Pending</div>;
        } else if (cellContent == 1) {
          return <div className="task-btn process">In process</div>;
        } else if (cellContent == 2) {
          return <div className="task-btn readyTest">Ready For Test</div>;
        } else if (cellContent == 3) {
          return <div className="task-btn completed">Completed</div>;
        } else {
          return <div className="task-btn overdue">Overdue</div>;

        }
      },
    },
    {
      dataField: "actions",
      text: "Actions",
      formatter: (cellContent, row) => {
        if (row.taskStatus == 0) {
          return (
            <div className="row-buttons">
              <button className="edit-row" onClick={() => {
                handleViewShow()
                setTaskId(row._id)
              }}>
                <Eye />
              </button>
              <button className="delete-row" onClick={deleteTask}>
                <Trash />
              </button>
            </div>
          );
        } else {
          return (
            <div className="row-buttons">
              <button className="edit-row" onClick={() => {
                      handleViewShow()
                      setTaskId(row._id)
              }}>
                <Eye />
              </button>
            </div>
          );
        }
      },
      searchable: false,
    },
  ];

  /** modals */
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [viewShow, setViewShow] = useState(false);
  const handleViewClose = () => {
    setViewShow(false)
    setTaskId("")
  };
  const handleViewShow = () => setViewShow(true);

  /** delete task */
  const deleteTask = () => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are deleting the task",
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
      <TaskStatistics tasks={tasks} />
      <div className="tasks">
        <button className="create-btn" onClick={handleShow}>
          <span className="create-btn-icon">
            <PlusCircleFill />
          </span>{" "}
          New Task{" "}
        </button>
        <AddTask
          key={show ? "addTaskShow" : "addTaskHidden"}
          show={show}
          onHide={() => handleClose()}
          modalTitle="Create New Task"
          getTasks={getTasks}
        />
        <ViewTask
          key={viewShow ? "viewTaskVisible" : "viewTaskHidden"}
          show={viewShow}
          onHide={() => handleViewClose()}
          getTasks={getTasks}
          taskId={taskId}
        />
        <MainTable sizePerPage={10} data={tasks} columns={columns} />
      </div>
    </>
  );
};

export default TaskList;
