import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export const createReport = (data) =>
  API.post("reports/create/", data);

export const getReports = () =>
  API.get("reports/list/");
