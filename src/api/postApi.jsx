import axios from "axios";

const api = axios.create({
    baseURL: "https://restcountries.com/v3.1",
});

export const getCountryData = async () => {
    const response = await api.get("/all?fields=name,population,region,capital,flags")
    return response.data
}

export const getCountryIndData = (name) => {

    return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`)
}