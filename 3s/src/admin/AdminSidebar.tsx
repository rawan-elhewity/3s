import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  Calculator,
  BarChart3,
  Settings,
  Shield,
  Building,
  MessageSquare,
  Calendar,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  isOpen: boolean;
}

const AdminSidebar = ({ isOpen }: AdminSidebarProps) => {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['content', 'forms']);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'لوحة التحكم',
      icon: LayoutDashboard,
      path: '/admin',
      badge: null
    },
    {
      id: 'analytics',
      label: 'التحليلات',
      icon: BarChart3,
      path: '/admin/analytics',
      badge: null
    },
    {
      id: 'forms',
      label: 'إدارة النماذج',
      icon: MessageSquare,
      children: [
        { label: 'الاستفسارات', path: '/admin/contacts', icon: MessageSquare, badge: '12' },
        { label: 'طلبات الاستشارة', path: '/admin/consultations', icon: Users, badge: '8' },
        { label: 'حسابات التكلفة', path: '/admin/calculations', icon: Calculator, badge: '15' }
      ]
    },
    {
      id: 'content',
      label: 'إدارة المحتوى',
      icon: FileText,
      children: [
        { label: 'المدونة', path: '/admin/blog', icon: FileText, badge: null },
        { label: 'الخدمات', path: '/admin/services', icon: Shield, badge: null },
        { label: 'المشاريع', path: '/admin/projects', icon: Building, badge: null },
        { label: 'الصفحات الثابتة', path: '/admin/pages', icon: FileText, badge: null }
      ]
    },
    {
      id: 'users',
      label: 'إدارة المستخدمين',
      icon: Users,
      path: '/admin/users',
      badge: null
    },
    {
      id: 'appointments',
      label: 'المواعيد',
      icon: Calendar,
      path: '/admin/appointments',
      badge: '3'
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: Settings,
      path: '/admin/settings',
      badge: null
    }
  ];

  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (children: any[]) => children?.some(child => isActive(child.path));

  return (
    <aside className={cn(
      "fixed right-0 top-0 h-full bg-white border-l border-gray-200 shadow-lg transition-all duration-300 z-40",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          {isOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">3S Admin</h2>
                <p className="text-xs text-gray-500">Control Panel</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedMenus.includes(item.id);
            const active = isActive(item.path) || (hasChildren && isParentActive(item.children));

            return (
              <div key={item.id}>
                {hasChildren ? (
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      active ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100",
                      !isOpen && "justify-center"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {isOpen && <span>{item.label}</span>}
                    </div>
                    {isOpen && (
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </div>
                    )}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      active ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100",
                      !isOpen && "justify-center"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {isOpen && <span>{item.label}</span>}
                    </div>
                    {isOpen && item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}

                {/* Submenu */}
                {hasChildren && isExpanded && isOpen && (
                  <div className="mr-4 mt-2 space-y-1">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const childActive = isActive(child.path);

                      return (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                            childActive
                              ? "bg-primary/10 text-primary border-r-2 border-primary"
                              : "text-gray-600 hover:bg-gray-50"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <ChildIcon className="w-4 h-4" />
                            <span>{child.label}</span>
                          </div>
                          {child.badge && (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              {child.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          {isOpen ? (
            <div className="text-center">
              <p className="text-xs text-gray-500">© 2024 شركة 3S</p>
              <p className="text-xs text-gray-400">الإصدار 1.0.0</p>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-xs font-bold text-gray-600">3S</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;