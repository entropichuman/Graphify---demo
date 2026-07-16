// useAuth — thin hook that grabs the AuthContext and throws if used outside
// of an <AuthProvider>. Cleaner call site than useContext(AuthContext)!.

import { useContext } from "react";
import { AuthContext, type AuthContextValue } from "../context/AuthContext";

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
