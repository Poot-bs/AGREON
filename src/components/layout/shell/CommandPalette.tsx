import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CornerDownLeft, MapPin, Cpu } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { buildCommandItems } from './navConfig';

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen, closeCommandPalette, openGlobalScan, fields, devices } = useAppStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const allItems = useMemo(() => buildCommandItems(), []);

  const fieldItems = useMemo(
    () =>
      fields.map((f) => ({
        id: `field-${f.id}`,
        label: f.name,
        description: `${f.cropType} · ${f.area} ${f.areaUnit}`,
        path: `/fields/${f.id}`,
        category: 'Fields',
        icon: MapPin,
      })),
    [fields]
  );

  const deviceItems = useMemo(
    () =>
      devices.slice(0, 8).map((d) => ({
        id: `device-${d.id}`,
        label: d.name,
        description: d.type,
        path: '/devices',
        category: 'Devices',
        icon: Cpu,
      })),
    [devices]
  );

  const searchable = useMemo(() => {
    const base = [...allItems, ...fieldItems, ...deviceItems];
    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 12);
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [allItems, fieldItems, deviceItems, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof searchable>();
    searchable.forEach((item) => {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    });
    return map;
  }, [searchable]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [commandPaletteOpen]);

  const runItem = (item: (typeof searchable)[0] & { action?: string }) => {
    closeCommandPalette();
    if (item.action === 'global-scan') {
      openGlobalScan();
      return;
    }
    if (item.path) navigate(item.path);
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            className="cmd-palette__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCommandPalette}
          />
          <motion.div
            className="cmd-palette"
            role="dialog"
            aria-label="Command search"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cmd-palette__search">
              <Search size={18} className="cmd-palette__search-icon" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search crops, fields, sensors, reports..."
                className="cmd-palette__input"
              />
              <kbd className="cmd-palette__kbd">esc</kbd>
            </div>
            <div className="cmd-palette__results">
              {searchable.length === 0 ? (
                <p className="cmd-palette__empty">No results found</p>
              ) : (
                Array.from(grouped.entries()).map(([category, items]) => (
                  <div key={category} className="cmd-palette__group">
                    <p className="cmd-palette__group-label">{category}</p>
                    <ul>
                      {items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              className="cmd-palette__item"
                              onClick={() => runItem(item)}
                            >
                              <span className="cmd-palette__item-icon">
                                <Icon size={16} />
                              </span>
                              <span className="cmd-palette__item-text">
                                <span className="cmd-palette__item-label">{item.label}</span>
                                {item.description && (
                                  <span className="cmd-palette__item-desc">{item.description}</span>
                                )}
                              </span>
                              <CornerDownLeft size={14} className="cmd-palette__item-hint" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>
            <div className="cmd-palette__footer">
              <span>↑↓ navigate</span>
              <span><kbd>↵</kbd> open</span>
              <span><kbd>⌘K</kbd> toggle</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
