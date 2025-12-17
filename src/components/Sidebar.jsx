import { NavLink } from "react-router-dom";

function SideBar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0">
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        Blog Admin
      </div>

      <nav className="mt-4 flex flex-col gap-2 px-2">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/blogs">Blogs</NavLink>
      </nav>
    </aside>
  );
}

export default SideBar;
