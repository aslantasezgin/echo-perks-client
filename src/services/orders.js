import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";

export const getAllOrders = async () => {
  const response = await fetch(`${BASE_URL}/getAllOrders`, {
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

export const getOrderDetail = async (id) => {
  const response = await fetch(`${BASE_URL}/getOrderDetail/${id}`, {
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


export const acceptOrder = async(id,data) => {
  const response = await fetch(`${BASE_URL}/acceptOrder/${id}`, {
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

export const rejectOrder = async(id,data) => {
    const response = await fetch(`${BASE_URL}/rejectOrder/${id}`, {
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
