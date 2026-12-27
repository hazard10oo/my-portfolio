import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggle = () => {
    setIsDark(!isDark);
    try {
      localStorage.setItem("theme", isDark ? "light" : "dark");
    } catch {
      // storage can be blocked, the toggle still works
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={isDark}
      className="flex h-11 shrink-0 items-center"
    >
      <span
        className={`relative flex h-8 w-16 items-center rounded-full p-0.5 shadow-inner transition-colors duration-500 ${isDark ? "bg-[#3a3a3a]" : "bg-[#e4e4e4]"}`}
      >
        <span
          className={`size-7 rounded-full shadow-md transition-[translate,background-color] duration-500 ease-in-out motion-reduce:transition-none ${isDark ? "translate-x-8 bg-[#777]" : "translate-x-0 bg-[#e9a23b]"}`}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`absolute left-2 size-4 fill-none stroke-current stroke-2 transition-colors duration-500 ${isDark ? "text-[#999]" : "text-white"}`}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`absolute right-2 size-4 fill-none stroke-current stroke-2 transition-colors duration-500 ${isDark ? "text-white" : "text-[#777]"}`}
        >
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
        </svg>
      </span>
    </button>
  );
}

export default ThemeToggle;
