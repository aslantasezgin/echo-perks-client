import MainContentTitle from "@/components/global/mainContent/MainContentTitle";
import UserList from "@/components/users/UserList";
import React from "react";

const Users = () => {
  return (
    <>
      <MainContentTitle title={"Users"} />
      <UserList/>
    </>
  );
};

export default Users;
