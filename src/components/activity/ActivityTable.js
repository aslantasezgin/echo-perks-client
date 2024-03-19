"use client";
import React, { useState } from "react";
import MainTable from "../global/table/MainTable";
import { Eye, Funnel, Trash } from "react-bootstrap-icons";
import ActivitiesData from "../../dummy/activities.json";
import filterFactory, {
  dateFilter,
  Comparator,
} from "react-bootstrap-table2-filter";

import "./Activity.css";

const ActivityTable = () => {
  const activities = ActivitiesData;

  const [showStartDateFilter, setShowStartDateFilter] = useState(false);
  const [showEndDateFilter, setShowEndDateFilter] = useState(false);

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

  const columns = [
    {
      dataField: "activity_title",
      text: "Activity Title",
      searchable: true,
    },
    {
      dataField: "task_title",
      text: "Task Title",
      searchable: true,
    },
    {
      dataField: "task_description",
      text: "Task Description",
      searchable: false,
    },
    {
      dataField: "task_person_lead",
      text: "Lead",
      searchable: false,
    },
    {
      dataField: "task_person",
      text: "Person",
      searchable: false,
    },
    {
      dataField: "task_start_date",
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
    },
    {
      dataField: "task_end_date",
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
    },

    {
      dataField: "Point",
      text: "Point",
      searchable: false,
    },
  ];

  return (
    <>
      <div className="activity-table">
        <MainTable sizePerPage={10} data={activities} columns={columns} />
      </div>
    </>
  );
};

export default ActivityTable;
