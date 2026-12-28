import { useEffect, useState } from 'react';

export function useThemeToggle(initialDark = false) {
  const [isDark, setIsDark] = useState(initialDark);

  useEffect(() => {
    const htmlEl = document.documentElement;
    htmlEl.classList.toggle('dark', isDark);
    htmlEl.style.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return { isDark, toggleTheme };
}
