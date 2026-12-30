import axios from "axios";

export const axiosPublic = axios.create({
    baseURL: import.meta.env.REACT_APP_BASE_URL,
    headers: {
        'Access-Control-Allow-Origin': '*'
    },
    withCredentials: true
})

export const axiosPrivate = axios.create({
    baseURL: import.meta.env.REACT_APP_BASE_URL,
    headers: {
        'Access-Control-Allow-Origin': `${import.meta.env.REACT_APP_CLIENT_URL}`
    },
    withCredentials: true
})
