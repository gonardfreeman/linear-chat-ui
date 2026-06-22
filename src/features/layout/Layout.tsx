import { Outlet } from "react-router";

import { Toaster } from "@/components/ui/sonner";
import Header from "@/features/header/Header";

function Layout() {
  return (
    <>
      <Header />
      <main className="px-6">
        <Outlet />
      </main>
      <Toaster />
    </>
  );
}

export default Layout;
