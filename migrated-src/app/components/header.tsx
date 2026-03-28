import { Link, useLocation } from "react-router";
import { Wind } from "lucide-react";

export function Header() {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/homepage" },
    { name: "Lightgate", path: "/lightgate" },
    { name: "Anemometer", path: "/anemometer" },
    { name: "Other", path: "/other" },
    { name: "Analytics", path: "/analytics" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <header className="bg-[#90b8ad] text-white">
      <div className="px-6 py-4 flex items-center justify-between">
        <Link to="/homepage" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <Wind className="w-8 h-8" />
          <h1 className="text-2xl font-normal">Remote Monitoring System</h1>
        </Link>
        <nav className="flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-white/90 hover:text-white transition-colors ${
                location.pathname === link.path ? "font-semibold text-white" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
