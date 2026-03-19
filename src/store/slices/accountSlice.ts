import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IUserProfile } from "@/types/account.types";
import { clearCookies } from "@/lib/utils/cookies";

const initialState = {};

const accountSlice = createSlice({
  name: "accountSlice",
  initialState,
  reducers: {
    logoutUser: () => {
      clearCookies();
      
      return initialState;
    },
    setUser: (state, action: PayloadAction<IUserProfile>) => {
      return { ...state, ...action.payload };
    },
    updateUser: (state, action: PayloadAction<Partial<IUserProfile>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export default accountSlice.reducer;
export const { logoutUser, setUser, updateUser } = accountSlice.actions;
