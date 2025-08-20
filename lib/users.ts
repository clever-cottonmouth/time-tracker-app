export type UserRecord = { id: string; email: string; password: string };

const globalAny: any = globalThis as any;
if (!globalAny.__users) {
  globalAny.__users = new Map<string, UserRecord>();
}
const users: Map<string, UserRecord> = globalAny.__users;

// Seed the store with the credentials you provided
const seededEmail = "mirajhadish48@gmail.com";
if (!users.has(seededEmail)) {
  users.set(seededEmail, {
    id: seededEmail,
    email: seededEmail,
    password: "Ansari@123",
  });
}

export function getUserByEmail(email?: string) {
  if (!email) return undefined;
  return users.get(email);
}

export function validateUser(email: string, password: string) {
  const u = getUserByEmail(email);
  if (!u) return false;
  return u.password === password;
}

export function createUser(email: string, password: string) {
  if (users.has(email)) return users.get(email)!;
  const user: UserRecord = { id: email, email, password };
  users.set(email, user);
  return user;
}
