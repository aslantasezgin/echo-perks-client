import MainTable from "@/components/global/table/MainTable";
import { formatDate } from "@/helpers/formatDate";
import React from "react";

const UserPointHistory = (props) => {
  const imgURL =
    "https://cdni.iconscout.com/illustration/premium/thumb/search-result-not-found-2130355-1800920.png";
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
        <div className="nothing-area">
        <img className="nothing-img" style={{width:"100%", height:"100%",objectFit:"cover", objectPosition:"center", opacity:"1"}} src={imgURL}></img>
        <h2 className="nothing-text">There's nothing to see here.</h2>
        </div>
      )}
    </div>
  );
};

export default UserPointHistory;
