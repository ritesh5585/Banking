import { Outlet, NavLink } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <nav className="flex gap-4 p-4 border-b">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>

      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
