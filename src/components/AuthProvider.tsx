"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  clearSession,
  readSession,
  readUsers,
  saveSession,
  saveUsers,
  toSession,
  type Session,
  type UserRecord,
  type UserType,
} from "@/lib/auth";

type SignupInput = {
  fullName: string;
  address: string;
  phone: string;
  userType: UserType;
  email: string;
  password: string;
};

type AuthContextValue = {
  session: Session | null;
  ready: boolean;
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  signup: (input: SignupInput) => { ok: true } | { ok: false; error: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSession(readSession());
    setReady(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      ready,
      login: (email, password) => {
        const users = readUsers();
        const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
        if (!found || found.password !== password) {
          return { ok: false, error: "Invalid email or password." };
        }
        const next = toSession(found);
        saveSession(next);
        setSession(next);
        return { ok: true };
      },
      signup: (input) => {
        const users = readUsers();
        const email = input.email.toLowerCase().trim();
        if (!input.fullName.trim() || !input.address.trim() || !input.phone.trim() || !email || !input.password) {
          return { ok: false, error: "Please fill in all fields." };
        }
        if (input.password.length < 6) {
          return { ok: false, error: "Password must be at least 6 characters." };
        }
        if (users.some((u) => u.email.toLowerCase() === email)) {
          return { ok: false, error: "An account with this email already exists." };
        }
        const record: UserRecord = { ...input, email, fullName: input.fullName.trim(), address: input.address.trim(), phone: input.phone.trim() };
        saveUsers([...users, record]);
        const next = toSession(record);
        saveSession(next);
        setSession(next);
        return { ok: true };
      },
      logout: () => {
        clearSession();
        setSession(null);
      },
    }),
    [session, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
