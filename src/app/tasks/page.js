import MainContentTitle from "@/components/global/mainContent/MainContentTitle";
import TaskList from "@/components/tasks/TaskList";
import React from "react";

const Users = () => {
  return (
    <>
      <MainContentTitle title={"Tasks"} />
      <TaskList/>
    </>
  );
};

export default Users;
