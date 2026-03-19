"use client";

import FontProvider from "./font-provider";
import { ReduxProvider } from "./redux-provider";
import ToastProvider from "./toast-provider";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReduxProvider>
      <FontProvider>
        <ToastProvider>{children}</ToastProvider>
      </FontProvider>
    </ReduxProvider>
  );
};
