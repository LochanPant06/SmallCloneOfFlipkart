import axios from "axios";

const instance = axios.create({
  baseURL : "https://fakestoreapi.com/"
})

export default instance;


// axios.create() se humne naya custom Axios instance banaya.

// Jis me humne baseURL set ki — "https://fakestoreapi.com/".

// Aur is instance ko default export kiya, taaki hum apne app me use as import axios from './axios' use kar sakein.