import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {};

const subscriptionPlanSlice = createSlice({
  name: "subscriptionPlanSlice",
  initialState,
  reducers: {
    setSubscriptionPlan: (state, action: PayloadAction<any>) => {
      return { ...state, ...action.payload };
    },
    updateSubscriptionPlan: (state, action: PayloadAction<Partial<any>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  setSubscriptionPlan,
  updateSubscriptionPlan
} = subscriptionPlanSlice.actions;

export default subscriptionPlanSlice.reducer;
