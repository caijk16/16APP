import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/", label: "首页", end: true, icon: HomeIcon },
  { to: "/album", label: "相册", icon: AlbumIcon },
  { to: "/records", label: "记录", icon: RecordsIcon },
  { to: "/vaccine", label: "疫苗", icon: VaccineIcon },
  { to: "/profile", label: "我的", icon: ProfileIcon },
];

export function TabBar() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 safe-pb px-3 pb-1 pt-2"
      style={{
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div className="mx-auto max-w-md rounded-3xl border border-white/80 bg-white/90 px-2 shadow-float backdrop-blur-md">
        <ul className="flex items-stretch justify-between gap-0.5 py-2">
          {tabs.map((t) => (
            <li key={t.to} className="flex-1">
              <NavLink
                to={t.to}
                end={t.end}
                className={({ isActive }) =>
                  [
                    "flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-bold transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-b from-macaron-cream to-macaron-pink/60 text-ink shadow-sm scale-105"
                      : "text-ink-muted hover:text-ink",
                  ].join(" ")
                }
              >
                <t.icon className="h-6 w-6" />
                {t.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
      <circle cx="12" cy="9" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function AlbumIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <circle cx="9" cy="10" r="2" />
      <path d="m15 14-2.5-2.5L8 16h8" />
    </svg>
  );
}

function RecordsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M8 6h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8" />
      <path d="M5 4h9v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M10 10h4M10 14h4" />
    </svg>
  );
}

function VaccineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 3v3M9 6h6" />
      <path d="M10 9h4v12a2 2 0 0 1-4 0V9Z" />
      <path d="M12 15v2" />
    </svg>
  );
}

function ProfileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
    </svg>
  );
}
