import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Time Tracker App",
  description: "Track time on tasks and projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Load Bootstrap via CDN to avoid PostCSS processing of a local CSS file */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          integrity="sha384-+qdLa6uZb1yZ3s2b6KkV7Q5Kk2eQmK1l3G5Q5b6j5y5a6k6b7c8d9e0f1g2h3i4j"
          crossOrigin="anonymous"
        />
        {/* Optional small inline styles that won't be processed by PostCSS */}
        <style>{`html,body,#root,main{height:100%}html,body{margin:0;padding:0;background:#fff;color:#000}`}</style>
      </head>
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}