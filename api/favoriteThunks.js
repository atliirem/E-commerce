
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = 'https://eticaret.demo.pigasoft.com/apiv1/';
const API_KEY = 'SSVa97j7z83nMXDzhmmdHSSLPG9NueDf3J6BgCSS';
export const IMG_BASE_URL = 'https://www.demo.pigasoft.com/eticaret/panel/uploads/';


axios.defaults.baseURL = API_BASE_URL;
axios.defaults.headers['X-API-KEY'] = API_KEY;
axios.defaults.headers['Content-Type'] = 'multipart/form-data';
export const toggleFavoritte = createAsyncThunk(
  "favoritte/toggle",
  async ({ product_id }) => {
    const params = new FormData();
    params.append("product_id", product_id);
    const res = await axios.post("toggleFavoritte", params);
    return res.data;
  }
);

export const getFavoritte = createAsyncThunk(
  "favoritte/get",
  async () => {
    const res = await axios.get("favoritte");
    return res.data;
  }
);
