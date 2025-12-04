import { useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

export default function ParentNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, currentUser, notifications } =
    useAppContext();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    {
      path: "/parent/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      path: "/parent/profiles",
      label: "Child Profiles",
      icon: Users,
    },
    {
      path: "/parent/schedule",
      label: "Schedule",
      icon: Calendar,
    },
    {
      path: "/parent/screen-time",
      label: "Screen Time",
      icon: Settings,
    },
    {
      path: "/parent/notifications",
      label: "Notifications",
      icon: Bell,
      badge: notifications.filter((n) => !n.read).length,
    },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2aaea5] to-[#a9dedb] rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">🌍</span>
            </div>
            <div>
              <h1 className="text-gray-900">
                Cultural Learning
              </h1>
              <p className="text-sm text-gray-500">
                Parent Dashboard
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all relative 
                    ${
                      isActive
                        ? "bg-[#a9dedb] text-[#104542]"
                        : "text-gray-600 hover:text-[#104542] hover:bg-[#a9dedb]"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>

                  {item.badge && item.badge > 0 && (
                    <div className="w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                      {item.badge}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* User menu */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-gray-900">
                {currentUser?.name}
              </div>
              <div className="text-sm text-gray-500">
                Parent Account
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}