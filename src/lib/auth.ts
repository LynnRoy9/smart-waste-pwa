export type UserType = "citizen" | "operator" | "admin";

export type UserRecord = {
  fullName: string;
  address: string;
  phone: string;
  userType: UserType;
  email: string;
  password: string;
};

export type Session = {
  fullName: string;
  address: string;
  phone: string;
  userType: UserType;
  email: string;
};

const USERS_KEY = "ecowatch_users";
const SESSION_KEY = "ecowatch_session";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readUsers(): UserRecord[] {
  if (!canUseStorage()) return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as UserRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: UserRecord[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readSession(): Session | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session) {
  if (!canUseStorage()) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (!canUseStorage()) return;
  localStorage.removeItem(SESSION_KEY);
}

export function toSession(user: UserRecord): Session {
  return {
    fullName: user.fullName,
    address: user.address,
    phone: user.phone,
    userType: user.userType,
    email: user.email,
  };
}

export function roleLabel(role: UserType) {
  return role === "citizen" ? "Citizen" : role === "operator" ? "Hysacam Operator" : "Administrator";
}
