import { createSlice } from "@reduxjs/toolkit";
import { login, logout } from "../../api"; 


const initialState = {
  user: null,
  token: null,
  isLoading: false,
  error: null, 

};

const authenticationSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
    },
    setAuthFromStorage: (state , action) => {
      state.token = action.payload.token;
      state.user = action.payload.user; 
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload?.data || null;
        state.token = action.payload?.sessionid || null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error?.message || "Login hatası";
      })

     // log out ikisini bir arada yaptık.
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
      })
      .addCase(logout.rejected, (state) => {
        state.isLoading = false;
        state.user = null;  
        state.token = null;
      });
  },
});

export const { clearAuth, setAuthFromStorage } = authenticationSlice.actions;
export default authenticationSlice.reducer;
