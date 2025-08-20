import { ReactNode } from "react";

export function Button({ children, onClick, className }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={`bg-blue-500 text-white p-2 rounded ${className}`}>
      {children}
    </button>
  );
}