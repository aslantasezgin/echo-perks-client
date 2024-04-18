import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";


export const createTeam = async(data) => {
  const response = await fetch(`${BASE_URL}/createTeam`, {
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


export const addLeadToTeam = async(id,data) => {
  const response = await fetch(`${BASE_URL}/addLeadToTeam/${id}`, {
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

export const updateTeam = async(id,data) => {
  const response = await fetch(`${BASE_URL}/updateTeam/${id}`, {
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

export const getAllTeams = async() => {
    const response = await fetch(`${BASE_URL}/getAllTeams`, {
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


export const getTeamDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/getTeamDetail/${id}`, {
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


export const deleteTeam = async(id) => {
  const response = await fetch(`${BASE_URL}/deleteTeam/${id}`, {
    method: 'DELETE',
    credentials: 'include',
    headers:{
      'Content-Type': 'application/json',
      'Cookie': `${getTokenFromCookie()}`,
      "Cache-Control": "no-cache",

    }
  })
  return await response.json()
}

export const getTeamUsers = async () => {
  const response = await fetch(`${BASE_URL}/getTeamUsers`, {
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
