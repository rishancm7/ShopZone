
import { NavLink } from "react-router-dom";
import {
  ShoppingBag,
  LayoutDashboard,
  Plus,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { darkMode, toggleTheme } = useTheme();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Add Product",
      path: "/create",
      icon: Plus,
    },
  ];

  const themeButton = (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
    </button>
  );

  return (
    <>
      {/* Mobile Navbar */}
      <nav className="md:hidden sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <ShoppingBag size={22} />
          </div>

          <h1 className="text-xl font-extrabold text-slate-800 dark:text-white">
            Shop<span className="text-blue-600">Zone</span>
          </h1>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 flex-col z-50 transition-colors duration-300">

        {/* Logo */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl">
              <ShoppingBag size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">
                Shop<span className="text-blue-600">Zone</span>
              </h1>

              <p className="text-xs text-slate-400">
                Product Management
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-4 py-6 flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-4">
            Main Menu
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.name === "Dashboard"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                        : "text-slate-500 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600"
                    }`
                  }
                >
                  <Icon size={20} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </div>

        {/* Theme Toggle */}
        <div className="px-4 pb-4">
          {themeButton}
        </div>

        {/* Admin Section */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-3 px-3 py-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              SZ
            </div>

            <div>
              <p className="text-sm font-bold text-slate-700 dark:text-white">
                ShopZone Admin
              </p>

              <p className="text-xs text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>

      </aside>
    </>
  );
}

export default Navbar;
