import MainTable from "@/components/global/table/MainTable";
import React from "react";

const UserPointHistory = () => {
  const users = [
    {
      id: 1,
      Process: "Earned",
      Point: 300,
      DateOfProcess: "2022-01-01",
    },
    {
      id: 2,
      Process: "Earned",
      Point: 400,
      DateOfProcess: "2022-01-01",
    },
    {
      id: 3,
      Process: "Earned",
      Point: 600,
      DateOfProcess: "2022-01-01",
    },
    {
      id: 4,
      Process: "Earned",
      Point: 600,
      DateOfProcess: "2022-01-01",
    },
    {
      id: 5,
      Process: "Earned",
      Point: 600,
      DateOfProcess: "2022-01-01",
    },
  ];

  const columns = [
    {
      dataField: "Process",
      text: "Process",
      searchable: true,
    },
    {
      dataField: "Point",
      text: "Point",
    },
    {
      dataField: "DateOfProcess",
      text: "Date",
    },
  ];

  return (
    <div>
      <MainTable sizePerPage={4} class="point-history-table" data={users} columns={columns} />
    </div>
  );
};

export default UserPointHistory;
