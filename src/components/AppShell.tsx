import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { MobileNav } from "./MobileNav";

export function AppShell() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full max-w-md mx-auto bg-white pb-20 md:pb-0">
        <Navbar />
        <main className="w-full px-0 py-4 sm:py-6">
          <Outlet />
        </main>
        <MobileNav />
      </div>
    </div>
  );
}
