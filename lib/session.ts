export type SessionUser = { id: string; email: string };

const globalAny: any = globalThis as any;
if (!globalAny.__sessions) {
  globalAny.__sessions = new Map<string, SessionUser>();
}
const sessions: Map<string, SessionUser> = globalAny.__sessions;

export function createSession(user: SessionUser) {
  const token = typeof crypto?.randomUUID === "function" ? crypto.randomUUID() : String(Date.now()) + Math.random();
  sessions.set(token, user);
  return token;
}

export function getSession(token?: string) {
  if (!token) return undefined;
  return sessions.get(token);
}

export function deleteSession(token?: string) {
  if (!token) return;
  sessions.delete(token);
}
