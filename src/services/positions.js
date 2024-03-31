import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";


export const getAllPositions = async() => {
    const response = await fetch(`${BASE_URL}/getAllPositions`, {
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