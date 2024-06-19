`use client`
const { getAllCities, getAllCountries } = require("@/services/location")



export const getCityName = async (id) => {
   const result = await getAllCities()
   const city = result.cities.find(city => city._id === id);
   console.log(city)
}

export const getCountryName = async (id) => {
    const result = await getAllCountries()
    const country = result.countries.find(country => country._id === id);
 }