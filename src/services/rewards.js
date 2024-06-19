import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";

export const getAllRewards = async () => {
  const response = await fetch(`${BASE_URL}/getAllRewards`, {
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

export const getRewardDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/getRewardDetail/${id}`, {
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


export const getRewardDetailBySlug = async (slug) => {
  const response = await fetch(`${BASE_URL}/getRewardDetailBySlug/${slug}`, {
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

export const updateReward = async(id,data) => {
  const response = await fetch(`${BASE_URL}/setReward/${id}`, {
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


export const earnReward = async(id) => {
  const response = await fetch(`${BASE_URL}/earnReward/${id}`, {
    method: 'POST',
    credentials: 'include',
    headers:{
      'Content-Type': 'application/json',
      'Cookie': `${getTokenFromCookie()}`
    },
    body: JSON.stringify({
    pointType:2
    }),

  })
  return await response.json()
}



export const deleteReward = async(id) => {
  const response = await fetch(`${BASE_URL}/deleteReward/${id}`, {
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


export const createReward = async(data) => {
    const response = await fetch(`${BASE_URL}/createReward`, {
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