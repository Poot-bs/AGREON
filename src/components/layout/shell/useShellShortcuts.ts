import { useEffect } from 'react';
import { useAppStore } from '@/store/appStore';

export function useShellShortcuts() {
  const toggleCommandPalette = useAppStore((s) => s.toggleCommandPalette);
  const closeCommandPalette = useAppStore((s) => s.closeCommandPalette);
  const commandPaletteOpen = useAppStore((s) => s.commandPaletteOpen);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleCommandPalette();
      }
      if (e.key === 'Escape' && commandPaletteOpen) {
        closeCommandPalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleCommandPalette, closeCommandPalette, commandPaletteOpen]);
}
