import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export const UserMenu: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="shell-user-menu" ref={ref}>
      <button
        type="button"
        className={`shell-user-menu__trigger ${open ? 'shell-user-menu__trigger--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <div className="shell-user-menu__avatar">{user?.name?.charAt(0) ?? 'U'}</div>
        <div className="shell-user-menu__text">
          <span className="shell-user-menu__name">{user?.name ?? 'User'}</span>
          <span className="shell-user-menu__email">{user?.email ?? ''}</span>
        </div>
        <ChevronDown size={16} className={`shell-user-menu__chevron ${open ? 'shell-user-menu__chevron--open' : ''}`} />
      </button>

      {open && (
        <div className="shell-user-menu__dropdown" role="menu">
          <div className="shell-user-menu__dropdown-header">
            <div className="shell-user-menu__avatar shell-user-menu__avatar--lg">
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            <div>
              <p className="shell-user-menu__dropdown-name">{user?.name}</p>
              <p className="shell-user-menu__dropdown-email">{user?.email}</p>
            </div>
          </div>
          <div className="shell-user-menu__divider" />
          <Link to="/settings" className="shell-user-menu__item" role="menuitem" onClick={() => setOpen(false)}>
            <Settings size={16} /> Settings
          </Link>
          <a href="https://agreon.ai" className="shell-user-menu__item" role="menuitem" target="_blank" rel="noreferrer">
            <HelpCircle size={16} /> Help Center
          </a>
          <div className="shell-user-menu__divider" />
          <button type="button" className="shell-user-menu__item shell-user-menu__item--danger" role="menuitem" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
};
