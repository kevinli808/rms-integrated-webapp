import { Outlet, useLocation } from "react-router";
import { Header } from "./header";

export function Layout() {
  const location = useLocation();
  const hideHeaderPaths = ["/", "/landing"];
  const shouldShowHeader = !hideHeaderPaths.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {shouldShowHeader && <Header />}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
