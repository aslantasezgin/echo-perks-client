import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";

export const getAllUsers = async () => {
  const response = await fetch(`${BASE_URL}/getAllUsers`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Cookie: `${getTokenFromCookie()}`,
      "Cache-Control": "no-cache",
    },
  });
  return await response.json();
};

export const getUserDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/getUserDetail/${id}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Cookie: `${getTokenFromCookie()}`,
      "Cache-Control": "no-cache",
    },
  });
  return await response.json();
};


export const setUser = async(id,data) => {
  const response = await fetch(`${BASE_URL}/updateUser/${id}`, {
    method: 'PUT',
    credentials: 'include',
    headers:{
      'Content-Type': 'application/json',
      'Cookie': `${getTokenFromCookie()}`
    },
    body: JSON.stringify(data),
  })
  return await response.json()
}


export const deactivateUser = async(id) => {
  const response = await fetch(`${BASE_URL}/passiveUser/${id}`, {
    method: 'PUT',
    credentials: 'include',
    headers:{
      'Content-Type': 'application/json',
      'Cookie': `${getTokenFromCookie()}`,
      "Cache-Control": "no-cache",

    }
  })
  return await response.json()
}


