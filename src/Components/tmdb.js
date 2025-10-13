import axios from "axios";

const TMDB_Token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1MjM5YmIyMWUxNjQ4ZjE3MWJjN2YyYzMyMTQxOGRhNSIsIm5iZiI6MTc1NjcxMzU4Ni4yLCJzdWIiOiI2OGI1NTI3MjVmNTFhMzkzN2FiNGY3YTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.s000LSoVFvtxwHQupEXFqVZxHu0t4D_1Dkyz4s3LzZI"

const tmdb = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        Accept: "application/json",
        Authorization: "Bearer " + TMDB_Token,

    },
});

export default tmdb;