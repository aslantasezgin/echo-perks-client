import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";


export const addPoint = async(data,id) => {
    const response = await fetch(`${BASE_URL}/addPoint/${id}`, {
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

  export const getUserPointHistory = async(id) => {
    const response = await fetch(`${BASE_URL}/getUserPointHistory/${id}`, {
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