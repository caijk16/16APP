import { Outlet } from "react-router-dom";
import { TabBar } from "./TabBar";

export function Layout() {
  return (
    <div className="relative mx-auto flex min-h-dvh max-w-md flex-col pb-24">
      <Outlet />
      <TabBar />
    </div>
  );
}
