import React from "react";
import "./Activity.css";
import ActivityCard from "./ActivityCard";
import ActivityTable from "./ActivityTable";

const Activity = () => {
  return (
    <div className="activity-content">
      <ActivityCard
        content="Task Statistics"
        size="8"
      />
      <ActivityCard
        title="Spent Points"
        title1="Earn Points"
        data="15000"
        data1="16000"
        content="Point Statistics"
        type="pie"
        size="4"
      />
      <ActivityTable/>

    </div>
  );
};

export default Activity;
