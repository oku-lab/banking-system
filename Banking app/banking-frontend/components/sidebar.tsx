// components/Sidebar.tsx
import {
  ChartBarIcon,
  CogIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
  WalletIcon,
  BellIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { Squares2X2Icon } from "@heroicons/react/24/solid";

const navItems = [
  { name: "Dashboard", icon: Squares2X2Icon, active: true },
  { name: "Analytics", icon: ChartBarIcon },
  { name: "Transactions", icon: ArrowPathIcon },
  { name: "Documents", icon: DocumentTextIcon },
  { name: "Operations", icon: CogIcon },
];

const accountItems = [
  { name: "Account", icon: UserCircleIcon },
  { name: "Activity", icon: BellIcon },
  { name: "Balance", icon: WalletIcon },
  { name: "Refund", icon: ArrowPathIcon, danger: true },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 bg-white border-r border-gray-200 p-6">
      <nav className="space-y-8">
        <div className="space-y-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                item.active
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </a>
          ))}
        </div>

        <div className="pt-6 border-t border-gray-100 space-y-1">
          {accountItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                item.danger
                  ? "text-red-600 hover:bg-red-50"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </a>
          ))}
        </div>

        <div className="pt-8 space-y-1">
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-medium"
          >
            <CogIcon className="w-5 h-5" />
            Settings
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-medium"
          >
            <QuestionMarkCircleIcon className="w-5 h-5" />
            Get Help
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-medium"
          >
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
            Log Out
          </a>
        </div>
      </nav>
    </aside>
  );
}