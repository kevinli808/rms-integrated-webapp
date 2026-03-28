"use client";
import { Header } from "./header";
import { usePathname } from "next/navigation";

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideHeaderPaths = ["/", "/landing"];
  const shouldShowHeader = !hideHeaderPaths.includes(pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {shouldShowHeader && <Header />}
      <main className="flex-1">{children}</main>
    </div>
  );
}
