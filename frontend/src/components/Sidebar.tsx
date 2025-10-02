import { Link, useLocation } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { MessageSquare, User, LogOut } from "lucide-react";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    {
      name: "Messages",
      href: "/dashboard",
      icon: MessageSquare,
      current:
        location.pathname === "/dashboard" ||
        location.pathname.startsWith("/dashboard/chat"),
    },
    {
      name: "Profile",
      href: "/dashboard/profile",
      icon: User,
      current: location.pathname === "/dashboard/profile",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex flex-1 flex-col">
        <div className="flex items-center border-b border-gray-200 px-4 py-6">
          <MessageSquare className="h-8 w-8 text-blue-600" />
          <span className="ml-2 text-xl font-bold text-gray-900">
            Messenger
          </span>
        </div>

        <nav className="flex-1 space-y-2 px-2 py-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors ${
                  item.current
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex-shrink-0 border-t border-gray-200 p-4">
          <div className="mb-4 flex items-center">
            <div className="flex-shrink-0">
              {user?.avatarUrl ? (
                <img
                  className="h-10 w-10 rounded-full"
                  src={user.avatarUrl}
                  alt={user.username}
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                  <User className="h-6 w-6 text-gray-600" />
                </div>
              )}
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-900">
                {user?.firstName && user?.lastName
                  ? `${user.firstName} ${user.lastName}`
                  : user?.username}
              </p>
              <p className="text-xs text-gray-500">@{user?.username}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full justify-start"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
