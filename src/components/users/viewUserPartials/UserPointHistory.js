import NotFound from "@/components/global/notFound/NotFound";
import MainTable from "@/components/global/table/MainTable";
import { formatDate } from "@/helpers/formatDate";
import React from "react";

const UserPointHistory = (props) => {

  const columns = [
    {
      dataField: "pointType",
      text: "Process",
      formatter: (cellContent, row) => {
        return row.pointType === "1" ? "Earned Point" : "Spending Point";
      },
    },
    {
      dataField: "point",
      text: "Point",
    },
    {
      dataField: "pointDate",
      text: "Date",
      formatter: (cellContent) => {
        return formatDate(cellContent);
      },
    },
  ];

  return (
    <div>
      {props.pointHistory.length > 0 ? (
        <MainTable
          sizePerPage={4}
          class="point-history-table"
          data={props.pointHistory}
          columns={columns}
        />
      ) : (
        <NotFound/>
      )}
    </div>
  );
};

export default UserPointHistory;
