import { Menu, RefreshCw, Bell } from 'lucide-react';
import { useState } from 'react';
import SearchBar from '../common/SearchBar';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
}

export default function Header({ onMenuClick, title }: HeaderProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      window.location.reload();
    }, 1000);
  };

  return (
    <header className="bg-slate-900 border-b border-slate-700 px-4 py-3 flex items-center gap-3">
      <button
        onClick={onMenuClick}
        className="lg:hidden text-slate-400 hover:text-white p-1"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <h1 className="text-white font-semibold text-lg flex-1">{title}</h1>

      <div className="hidden md:block flex-1 max-w-xs">
        <SearchBar />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleRefresh}
          className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Refresh data"
        >
          <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
        </button>
        <button
          className="relative text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
