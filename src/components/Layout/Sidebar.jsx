import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Mail,
  History,
  BarChart3,
  Users,
  Building2,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/envio-email', icon: Mail, label: 'Envio de E-mail' },
  { to: '/historico-consumo', icon: History, label: 'Histórico de Consumo' },
  { to: '/clientes', icon: Users, label: 'Clientes' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-16 bg-sidebar flex flex-col items-center py-6 gap-2 z-50 shadow-lg">
      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-6">
        <Building2 className="w-6 h-6 text-white" />
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `group relative w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-white/20 text-white shadow-md'
                  : 'text-white/50 hover:bg-white/10 hover:text-white/80'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="absolute left-16 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
        <Users className="w-5 h-5 text-white/60" />
      </div>
    </aside>
  );
}
