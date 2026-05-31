import { useThemeStore } from '@/store/themeStore';

export function useChartTheme() {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

  return {
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(28,43,34,0.08)',
    axis: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(28,43,34,0.45)',
    cursor: isDark ? 'rgba(106,210,165,0.06)' : 'rgba(63,156,107,0.06)',
    tooltipStyle: {
      background: isDark ? 'rgba(17,26,23,0.96)' : 'rgba(255,255,255,0.98)',
      border: isDark ? '1px solid rgba(106,210,165,0.18)' : '1px solid rgba(63,156,107,0.15)',
      borderRadius: '12px',
      fontSize: '12px',
      boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.4)' : '0 12px 32px rgba(12,23,18,0.12)',
      color: isDark ? '#F3F6F4' : '#1C2B22',
    },
    itemStyle: {
      color: isDark ? '#F3F6F4' : '#1C2B22',
    },
    legendStyle: {
      fontSize: '12px',
      color: isDark ? '#7F8E85' : '#7A8B80',
    },
  };
}
