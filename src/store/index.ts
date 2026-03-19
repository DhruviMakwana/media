import { combineReducers, configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import accountSlice from "./slices/accountSlice";
import subscriptionPlanSlice from "./slices/subscriptionPlanSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["account", "subscriptionPlan"],
};

const combineReducer = combineReducers({
  account: accountSlice,
  subscriptionPlan: subscriptionPlanSlice
});

const persistedReducer = persistReducer(persistConfig, combineReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Infer types for better TS support
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const persistor = persistStore(store);
