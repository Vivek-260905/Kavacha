import { Link, useLocation } from 'react-router-dom';
import { Shield, Home, Search, Link as LinkIcon, AlertTriangle, Settings, BookOpen } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-kavach-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                Kavach
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex flex-1 items-center justify-center gap-6">
            <NavLink to="/dashboard" icon={<Home size={18} />} label="Dashboard" active={isActive('/dashboard')} />
            <NavLink to="/scan-message" icon={<Search size={18} />} label="Messages" active={isActive('/scan-message')} />
            <NavLink to="/scan-url" icon={<LinkIcon size={18} />} label="URLs" active={isActive('/scan-url')} />
            <NavLink to="/scan-upi" icon={<AlertTriangle size={18} />} label="UPI" active={isActive('/scan-upi')} />
            <NavLink to="/learn" icon={<BookOpen size={18} />} label="Learn" active={isActive('/learn')} />
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/settings" className={`p-2 rounded-full transition-colors ${isActive('/settings') ? 'bg-slate-100 dark:bg-slate-800 text-kavach-600' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}>
              <Settings size={20} />
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border z-50 pb-safe">
        <div className="flex justify-around p-2">
          <MobileNavLink to="/dashboard" icon={<Home size={20} />} label="Home" active={isActive('/dashboard')} />
          <MobileNavLink to="/scan-message" icon={<Search size={20} />} label="Scan" active={isActive('/scan-message')} />
          <MobileNavLink to="/scan-url" icon={<LinkIcon size={20} />} label="Links" active={isActive('/scan-url')} />
          <MobileNavLink to="/scan-upi" icon={<AlertTriangle size={20} />} label="UPI" active={isActive('/scan-upi')} />
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, icon, label, active }) {
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active 
          ? 'bg-kavach-50 dark:bg-kavach-900/30 text-kavach-700 dark:text-kavach-500' 
          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'
      }`}
    >
      {icon}
      {label}
    </Link>
  );
}

function MobileNavLink({ to, icon, label, active }) {
  return (
    <Link 
      to={to} 
      className={`flex flex-col items-center p-2 min-w-[64px] rounded-lg ${
        active 
          ? 'text-kavach-600 dark:text-kavach-500' 
          : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
      }`}
    >
      {icon}
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </Link>
  );
}
