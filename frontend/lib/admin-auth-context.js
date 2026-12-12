"use client";

import { createContext, useContext } from "react";

export const AdminAuthContext = createContext(null);

export function useAdminUser() {
  return useContext(AdminAuthContext);
}
