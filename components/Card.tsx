import { ReactNode } from "react";

export function Card({ children }: { children: ReactNode }) {
  return <div className="bg-white p-4 rounded shadow-md">{children}</div>;
}