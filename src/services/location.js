import { BASE_URL } from "./api";
import { getTokenFromCookie } from "../helpers/getCookie";

export const getAllCountries = async() => {
    const response = await fetch(`${BASE_URL}/getAllCountries`, {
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

export const getAllCities = async() => {
    const response = await fetch(`${BASE_URL}/getAllCities`, {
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

export const getCitiesFromCountry = async(id) => {
    const response = await fetch(`${BASE_URL}/getCitiesFromCountry/${id}`, {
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