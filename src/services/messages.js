import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";




export const createMessage = async(data) => {
    const response = await fetch(`${BASE_URL}/createMessage`, {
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


  export const getTaskMessages = async(id) => {
    const response = await fetch(`${BASE_URL}/getMessages/${id}`, {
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

