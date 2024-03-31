import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";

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

