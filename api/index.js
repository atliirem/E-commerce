import {createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';


const API_BASE_URL = 'https://eticaret.demo.pigasoft.com/apiv1/';
const API_KEY = 'SSVa97j7z83nMXDzhmmdHSSLPG9NueDf3J6BgCSS';
export const IMG_BASE_URL = 'https://www.demo.pigasoft.com/eticaret/panel/uploads/';


axios.defaults.baseURL = API_BASE_URL;
axios.defaults.headers['X-API-KEY'] = API_KEY;
axios.defaults.headers['Content-Type'] = 'multipart/form-data';


export const login = createAsyncThunk(
  'authentication/login',
  async data => {
    const {email, password} = data;
    const params = new FormData();
    params.append('email', email);
    params.append('password', password);
    try {
      const res = await axios.post('login', params);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  },
);

export const logout = createAsyncThunk(
  'authentication/logout',
  async () => {
    try {
      const res = await axios.get('logout');
      return res.data;
    } catch (error) {
      console.log(error);
    }
  },
);
export const getSliders= createAsyncThunk(
  'sliders/getSliders',
  async()=> {
    try{
      const res= await axios.get('sliders');
      return res.data;
       
    }catch(error){
      console.log(error);
    }
  },
);

 export const getFirstCategories = createAsyncThunk(
  'firstCategories/getFirstCategories',
  async () => {
    try {
      const res = await axios.get('firstCategories');
      return res.data;
    } catch (error) {
      console.log(error);
    }
  },
);

export const getSecondCategories = createAsyncThunk(
  'secondCategories/getSecondCategories',
  async data => {
    const {first_category_id} = data;
    const params = new FormData();
    params.append('first_category_id', first_category_id);
    try {
      const res = await axios.post('secondCategories', params);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  },
);

export const getProductDetail = createAsyncThunk(
  'productDetail/getProductDetail',
  async data => {
    const {product_id} = data;
    const params = new FormData();
    params.append('product_id', product_id);
    try {
      const res = await axios.post('productDetail', params);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  },
);
export const getProductList = createAsyncThunk(
  'productList/getProductList',
  async ({ category_id, page = 0, per_page = 20, category = 1 }) => {
    const params = new FormData();           
    params.append('category_id', String(category_id));
    params.append('page', String(page));
    params.append('per_page', String(per_page));
    params.append('category', String(category)); 

    const res = await axios.post('productDetail', params);
    return res.data; 
  }
);

export const getBasket = createAsyncThunk('cart/getBasket', async () => {
  const res = await axios.get('getbasket');
  return res.data;
});

export const addBasket = createAsyncThunk(
  'cart/addBasket',
  async ({ product_id, qty }) => {
    const params = new FormData();
    params.append('product_id', product_id);
    params.append('qty', qty);
    const res = await axios.post('addbasket', params);
    return res.data;
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async ({ rowID }) => {
    const params = new FormData();
    params.append('rowID', rowID);
    const res = await axios.post('removeFromCart', params);
    return res.data;
  }
);

export const updateCart = createAsyncThunk(
  'cart/updateCart',
  async ({ rowID, qty }) => {
    const params = new FormData();
    params.append('rowID', rowID);
    params.append('qty', qty);
    const res = await axios.post('updatecart', params);
    return res.data;
  }
);






