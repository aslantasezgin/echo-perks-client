import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";




export const createTask = async(data) => {
    const response = await fetch(`${BASE_URL}/createTask`, {
      method: 'POST',
      credentials: 'include',
      headers:{
        'Content-Type': 'application/json',
        'Cookie': `${getTokenFromCookie()}`
      },
      body: JSON.stringify(data),
    })
    return await response.json()
  }


  export const getAllTasks = async() => {
    const response = await fetch(`${BASE_URL}/getAllTasks`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': `${getTokenFromCookie()}`,
          'Cache-Control': 'no-cache'
        },
      });
      return await response.json();
}

export const getTaskDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/getTaskDetail/${id}`, {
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


export const updateTasks = async(id,data) => {
  const response = await fetch(`${BASE_URL}/updateTask/${id}`, {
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