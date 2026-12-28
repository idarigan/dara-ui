/**
 * Dara UI - Centralized SVG Icons
 *
 * All manually built SVG icons used across the library.
 * Import from here instead of redefining in each component.
 */

// ============================================
// Navigation Icons
// ============================================

export const HomeIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

export const ExploreIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export const SettingsIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

// ============================================
// Form & UI Icons
// ============================================

export const SearchIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export const UserIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

export const LockIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
    />
  </svg>
);

export const CheckIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const StarIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
    />
  </svg>
);

// ============================================
// Notification & Status Icons
// ============================================

export const BellIcon = ({ className = "h-3 w-3" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

export const BellSlashIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.172 9.172a4 4 0 015.656 5.656M6 11c0-2.21 1.343-4.104 3.26-4.904M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11M4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9M3 3l18 18"
    />
  </svg>
);

export const CircleFilledIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
  </svg>
);

export const CircleOutlineIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
  </svg>
);

export const SparkleIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2z" />
    <path d="M19 15l.9 2.7L22 18.6l-2.1.9L19 22l-.9-2.5-2.1-.9 2.1-.9L19 15z" />
    <path d="M5 14l.7 2.1L8 16.8l-2.3.7L5 20l-.7-2.5L2 16.8l2.3-.7L5 14z" />
  </svg>
);

export const TrophyIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
    <path d="M17 4h3v2a3 3 0 01-3 3" />
    <path d="M7 4H4v2a3 3 0 003 3" />
  </svg>
);

export const PackageIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
    <path d="M3.27 6.96L12 12.01l8.73-5.05" />
    <path d="M12 22.08V12" />
  </svg>
);

export const TargetIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

export const BanIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M4.93 4.93l14.14 14.14" />
  </svg>
);

export const SettingsGearIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

export const FolderDocIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    <path d="M9 13h6M9 17h4" />
  </svg>
);

export const SwordsSmallIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.5 17.5L3 6V3h3l11.5 11.5" />
    <path d="M13 19l6-6" />
    <path d="M16 16l4 4" />
  </svg>
);

export const ChartSmallIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="12" width="4" height="9" rx="1" />
    <rect x="10" y="7" width="4" height="14" rx="1" />
    <rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
);

export const UserSmallIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-2a6 6 0 016-6h4a6 6 0 016 6v2" />
  </svg>
);

export const HomeSmallIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12l9-9 9 9" />
    <path d="M5 10v10h14V10" />
  </svg>
);

export const FolderSmallIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

// ============================================
// Character Icons
// ============================================

export const MoonOutlineIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

export const SkullIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* Cranium */}
    <path d="M5 11a7 7 0 0114 0v3a2 2 0 01-2 2h-1v2a1 1 0 01-1 1h-6a1 1 0 01-1-1v-2H7a2 2 0 01-2-2v-3z" />
    {/* Left eye */}
    <circle cx="9.5" cy="11" r="1.3" fill="currentColor" />
    {/* Right eye */}
    <circle cx="14.5" cy="11" r="1.3" fill="currentColor" />
    {/* Nose cavity */}
    <path d="M12 14v1.5" />
  </svg>
);

// ============================================
// Theme & Language Icons
// ============================================

export const MoonIcon = ({ className = "h-3 w-3" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
    />
  </svg>
);

export const SunIcon = ({ className = "h-3 w-3" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
    />
  </svg>
);

// ============================================
// Volume Icons
// ============================================

export const VolumeHighIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M6 10v4h3l4 4V6l-4 4H6z"
    />
  </svg>
);

export const VolumeMuteIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
    />
  </svg>
);

// ============================================
// Folder & Document Icons
// ============================================

export const FolderIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
    />
  </svg>
);

export const DocsIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
    />
  </svg>
);

export const MailIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

export const LogoutIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);

// ============================================
// Sidebar Navigation Icons
// ============================================

export const SidebarHomeIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

// ============================================
// Playback Icons
// ============================================

export const PlayIcon = ({ className = "h-3 w-3" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export const PauseIcon = ({
  className = "h-3 w-3",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
);

// ============================================
// Cart Icon
// ============================================

export const CartIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

// ============================================
// Close & Arrow Icons
// ============================================

export const CloseIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export const ChevronDownIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export const ChevronRightIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

export const ChevronLeftIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

// ============================================
// Status Icons
// ============================================

export const SuccessIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const ErrorIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export const WarningIcon = ({
  className = "h-5 w-5",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
);

export const InfoIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

// ============================================
// Avatar Fallback Icon
// ============================================

export const AvatarIcon = ({
  className = "w-1/2 h-1/2",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);

// ============================================
// Placeholder Icon (for cards)
// ============================================

export const ImagePlaceholderIcon = ({
  className = "w-10 h-10",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
    />
  </svg>
);

export const BlogPlaceholderIcon = ({
  className = "w-10 h-10",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5"
    />
  </svg>
);

// ============================================
// Quest & Mission Icons
// ============================================

export const FlagIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 21V3" />
    <path d="M4 3L20 7L4 11Z" />
  </svg>
);

export const ClockIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

// ============================================
// Feature & Action Icons
// ============================================

export const RocketIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
    <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

export const AnalyticsIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </svg>
);

export const SwordsIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.5 17.5L3 6V3h3l11.5 11.5" />
    <path d="M13 19l6-6" />
    <path d="M16 16l4 4" />
    <path d="M19 21l2-2" />
  </svg>
);

export const ChartBarIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="12" width="4" height="9" rx="1" />
    <rect x="10" y="7" width="4" height="14" rx="1" />
    <rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
);

// ============================================
// Social Media Icons
// ============================================

export const GithubIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

export const XTwitterIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const DiscordIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

export const YoutubeIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 01-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 01-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 011.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418zM15.194 12L10.001 15.002V8.998L15.194 12z"
      clipRule="evenodd"
    />
  </svg>
);

export const InstagramIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" />
  </svg>
);

export const LinkedinIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const BlueskyIcon = ({
  className = "h-4 w-4",
}: {
  className?: string;
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 01-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z" />
  </svg>
);

// ============================================
// Currency Icons
// ============================================

// Drawn narrower than its viewBox, the stroke adds weight
export const TomanIcon = ({
  className = "h-[0.95em] w-[0.9em]",
  title,
}: {
  className?: string;
  title?: string;
}) => (
  <svg
    className={className}
    viewBox="-0.4 -0.4 24.8 21.8"
    preserveAspectRatio="none"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth={0.7}
    strokeLinejoin="round"
    role={title ? "img" : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.54033 1.59776L8.66038 0.5L9.79741 1.6144L8.67735 2.71216L7.54033 1.59776ZM13.7317 3.97182L13.7397 4.03454C13.7757 4.22272 13.7757 4.38737 13.7757 4.5285V4.52851C13.7757 4.94015 13.7157 5.30475 13.5717 5.59877C13.4277 5.8928 13.2597 6.13979 13.0317 6.33973C12.8037 6.53966 12.5637 6.6808 12.2877 6.77489C12.0117 6.86898 11.7357 6.91602 11.4597 6.91602H6.10771C5.83172 6.91602 5.55572 6.86898 5.27972 6.77489C5.00372 6.6808 4.75172 6.5279 4.53572 6.33973C4.30772 6.13979 4.12772 5.8928 3.99572 5.59877C3.86373 5.29298 3.79173 4.94015 3.79173 4.52851C3.79173 4.38738 3.80373 4.22272 3.82773 4.03454L3.83569 3.97178V3.97177V3.97177C3.85717 3.8022 3.8797 3.62434 3.91173 3.44649L4.01972 2.84667C4.05572 2.64673 4.09172 2.47031 4.12772 2.30566C4.14746 2.17025 4.17531 2.05074 4.19793 1.95369L4.21172 1.89402C4.23572 1.78816 4.25972 1.69408 4.25972 1.69408L5.43572 2.04691C5.43075 2.07127 5.42372 2.10167 5.41548 2.1373L5.41548 2.13731L5.41547 2.13735L5.41545 2.13743L5.41543 2.13751L5.41541 2.13763C5.40378 2.18795 5.38975 2.24867 5.37572 2.31742C5.36814 2.35455 5.36056 2.39403 5.35261 2.43548L5.35257 2.4357L5.35255 2.43579L5.35254 2.43583L5.35254 2.43584L5.35253 2.43586C5.33531 2.5256 5.31632 2.62458 5.29172 2.72906C5.27053 2.81906 5.25349 2.91313 5.23572 3.01129L5.23572 3.0113L5.23572 3.01131L5.23572 3.01131L5.23572 3.01132C5.2233 3.0799 5.21053 3.15047 5.19572 3.22302C5.16369 3.3695 5.14117 3.52528 5.11969 3.67382L5.11172 3.72875L5.10136 3.79932L5.10136 3.79933L5.10135 3.79942L5.10134 3.79944L5.10133 3.79951C5.08103 3.93742 5.06198 4.06673 5.05172 4.18744C5.02772 4.32857 5.02772 4.44618 5.02772 4.54027C5.02772 4.82254 5.06372 5.03424 5.15972 5.18713C5.24372 5.34003 5.35172 5.44588 5.47172 5.52821C5.59172 5.61053 5.71172 5.65758 5.83172 5.6811C5.95172 5.70462 6.04772 5.70462 6.10771 5.70462H11.4597C11.5124 5.70462 11.5715 5.69832 11.6465 5.69033C11.674 5.6874 11.7035 5.68425 11.7357 5.6811C11.8557 5.65758 11.9757 5.61053 12.0957 5.52821C12.2157 5.45764 12.3237 5.34003 12.4077 5.18713C12.4917 5.02248 12.5397 4.81078 12.5397 4.54027C12.5397 4.46234 12.5315 4.36828 12.5218 4.25808V4.25808V4.25807V4.25806V4.25805L12.5157 4.18744C12.5054 4.06667 12.4864 3.93729 12.466 3.79929L12.4557 3.72875C12.4317 3.5641 12.4077 3.39944 12.3717 3.22302C12.3569 3.1505 12.3441 3.07996 12.3317 3.0114L12.3317 3.01133C12.3139 2.91316 12.2969 2.81907 12.2757 2.72906C12.2593 2.62458 12.2373 2.5256 12.2173 2.43586L12.2173 2.43583L12.2173 2.43573C12.2081 2.39419 12.1993 2.35462 12.1917 2.31742C12.1776 2.24853 12.1636 2.18771 12.1519 2.13733C12.1437 2.10169 12.1367 2.07127 12.1317 2.04691L13.3077 1.69408C13.3077 1.70698 13.3149 1.73404 13.3254 1.77332L13.3254 1.77336L13.3254 1.77337L13.3254 1.77342L13.3254 1.77345C13.334 1.80575 13.3449 1.8463 13.3557 1.89402C13.3672 1.945 13.3788 2.00417 13.3917 2.07022L13.3917 2.07033L13.3917 2.07038L13.3917 2.0704L13.3918 2.07071L13.3918 2.07091L13.3919 2.07109C13.4057 2.14193 13.4211 2.22066 13.4397 2.30566C13.4757 2.45855 13.5117 2.64673 13.5477 2.84667C13.5797 2.97211 13.601 3.108 13.6223 3.2439L13.6223 3.24393C13.633 3.31188 13.6437 3.37984 13.6557 3.44649C13.6877 3.62436 13.7102 3.80223 13.7317 3.97182ZM2.80692 16.5666C2.42365 16.5558 2.09497 16.5198 1.82819 16.4659C1.5063 16.4008 1.23592 16.3097 1.01704 16.1926C0.798155 16.0754 0.617899 15.9193 0.489144 15.7371C0.36039 15.5549 0.257387 15.3337 0.180134 15.0994C0.102881 14.8522 0.0513797 14.5789 0.0385042 14.2796C0.0127534 13.9802 -0.00012207 13.6419 -0.00012207 13.2775V1.68229H1.31317V13.2645C1.31317 13.6809 1.31317 14.0063 1.3518 14.2665C1.37755 14.5268 1.44193 14.722 1.55781 14.8652C1.67368 15.0083 1.84106 15.0994 2.05995 15.1515C2.27041 15.2015 2.58802 15.2275 3.00133 15.2294H3.61807C3.79832 15.2294 3.93995 15.1644 4.05583 15.0342C4.17171 14.9041 4.27471 14.7349 4.35197 14.5137C4.4421 14.3055 4.51935 14.0582 4.58372 13.7849C4.6481 13.5116 4.73823 13.2253 4.82836 12.939C4.91849 12.6527 5.03437 12.3664 5.16312 12.0931C5.29187 11.8199 5.44638 11.5726 5.63951 11.3644C5.83264 11.1562 6.07728 10.974 6.34766 10.8438C6.63092 10.7137 6.96568 10.6486 7.36482 10.6486L7.33907 10.6356C7.80258 10.6356 8.20172 10.7267 8.53648 10.9089C8.88412 11.0781 9.16738 11.3253 9.38626 11.6246C9.60514 11.924 9.77252 12.2623 9.8884 12.6527C10.0043 13.0431 10.0558 13.4466 10.0558 13.863C10.0558 14.3185 10.0172 14.7219 9.9399 15.0473C9.86265 15.3726 9.75965 15.6589 9.64377 15.8801C9.51501 16.1014 9.37339 16.2836 9.21888 16.4137C9.06437 16.5568 8.90987 16.661 8.74249 16.726C8.58798 16.7911 8.43348 16.8431 8.27897 16.8692C8.12447 16.8952 7.99571 16.9082 7.89271 16.9082C7.66095 16.9082 7.44207 16.8822 7.23606 16.8431C7.03006 16.7911 6.81117 16.726 6.59229 16.6349C6.37341 16.5438 6.14165 16.4397 5.89702 16.3096C5.7915 16.2534 5.68359 16.1949 5.57121 16.1339L5.57119 16.1339C5.42304 16.0535 5.26714 15.9689 5.09874 15.8801C4.71248 16.3356 4.22321 16.5699 3.61807 16.5699H3.05136V16.57L3.00524 16.5699H2.80692V16.5666ZM7.99571 15.5678H7.86696L7.85408 15.6068C7.69958 15.6068 7.54507 15.5808 7.39057 15.5418C7.23606 15.5027 7.06868 15.4377 6.88843 15.3596C6.75397 15.3013 6.61235 15.2286 6.46357 15.1522L6.46355 15.1522L6.46339 15.1521C6.41277 15.1261 6.36131 15.0997 6.30903 15.0733C6.10303 14.9562 5.88414 14.839 5.63951 14.7219C5.71676 14.5007 5.78114 14.2925 5.83264 14.0712C5.86793 13.9107 5.90927 13.7624 5.94836 13.6222L5.94837 13.6221L5.94837 13.6221C5.96633 13.5577 5.98381 13.495 6.00002 13.4336C6.05152 13.2253 6.1159 13.0431 6.18028 12.874C6.24466 12.6918 6.32191 12.5486 6.42491 12.4185C6.52792 12.2883 6.64379 12.1842 6.78542 12.1192C6.92705 12.0411 7.10731 12.002 7.31332 12.002C7.5322 12.002 7.72533 12.0411 7.87984 12.1192C8.03434 12.1972 8.17597 12.3014 8.27897 12.4185C8.39485 12.5356 8.47211 12.6788 8.53648 12.8219C8.60086 12.9651 8.63948 13.1082 8.67811 13.2513L8.67811 13.2514C8.71674 13.3945 8.74249 13.5116 8.74249 13.6288C8.75536 13.7459 8.75536 13.824 8.75536 13.876C8.75536 14.1623 8.74249 14.4096 8.70386 14.6048C8.67811 14.8 8.62661 14.9562 8.57511 15.0863C8.52361 15.2034 8.45923 15.3075 8.39485 15.3726C8.34228 15.4257 8.28112 15.4615 8.22539 15.4941C8.21288 15.5014 8.20065 15.5086 8.18885 15.5157C8.12447 15.5418 8.06009 15.5678 7.99571 15.5678ZM12.3989 19.1466C13.1071 19.1466 13.6993 19.0945 14.1886 18.9774C14.665 18.8733 15.0513 18.7041 15.3345 18.4698C15.5792 18.2746 15.7594 18.0144 15.8624 17.715C15.9783 17.4027 16.0427 17.0253 16.0427 16.5698H14.7551C14.4332 16.5698 14.0985 16.5178 13.7637 16.4267C13.429 16.3356 13.12 16.1664 12.8496 15.9322C12.5792 15.7109 12.3603 15.4116 12.18 15.0472C12.0127 14.6829 11.9225 14.2274 11.9225 13.6938C11.9225 13.3815 11.9483 13.0952 11.9998 12.8479C12.0513 12.5876 12.1285 12.3664 12.2058 12.1712C12.2959 11.976 12.3861 11.7938 12.4762 11.6507L12.5249 11.5828C12.6081 11.4664 12.6838 11.3607 12.7594 11.2733C13.0169 11.013 13.3131 10.8178 13.6478 10.6746C13.9826 10.5315 14.3302 10.4664 14.7165 10.4664C15.0513 10.4664 15.3603 10.5185 15.6564 10.6226C15.9525 10.7267 16.2101 10.8829 16.4418 11.0911C17.0727 11.6897 17.3946 12.6267 17.3946 13.889V15.2294H18.4504V15.2295H21.0257C21.0901 15.2295 21.1931 15.2295 21.3219 15.2035C21.4506 15.1774 21.5794 15.1254 21.7081 15.0343C21.8369 14.9432 21.9528 14.8261 22.0429 14.6569C22.1459 14.4877 22.1845 14.2535 22.1845 13.9411C22.1845 13.837 22.1845 13.7069 22.1588 13.5507C22.1478 13.4171 22.1273 13.2739 22.1055 13.1212C22.1018 13.0955 22.0981 13.0695 22.0944 13.0432C22.0916 13.023 22.0887 13.0028 22.0859 12.9823C22.0628 12.818 22.0386 12.6456 22.0043 12.4836C21.9884 12.4033 21.9747 12.3252 21.9614 12.2493C21.9423 12.1407 21.924 12.0366 21.9013 11.937C21.8749 11.8214 21.8545 11.7119 21.836 11.6126C21.8275 11.5666 21.8193 11.5227 21.8111 11.4815C21.7961 11.4053 21.781 11.338 21.7685 11.2822C21.7596 11.2428 21.7521 11.2092 21.7468 11.1822L23.0086 10.7918C23.0086 10.7918 23.0343 10.8959 23.0601 11.013C23.0646 11.0338 23.0696 11.0559 23.0749 11.0791C23.0991 11.1865 23.129 11.3187 23.1502 11.4685C23.1888 11.6507 23.2274 11.8459 23.2661 12.0672L23.382 12.7309C23.4163 12.9276 23.4405 13.1244 23.4635 13.312C23.4664 13.3353 23.4692 13.3585 23.4721 13.3815C23.4978 13.5898 23.5107 13.7719 23.5107 13.9281C23.5107 14.3836 23.4335 14.774 23.2918 15.1124C23.1502 15.4377 22.9571 15.711 22.7124 15.9322C22.4807 16.1404 22.2103 16.3096 21.9142 16.4137C21.618 16.5178 21.3219 16.5699 21.0257 16.5699H18.1159V16.5698H17.3946C17.3946 17.2466 17.2916 17.8192 17.0985 18.3007C16.9053 18.7822 16.6092 19.1986 16.1972 19.524C15.7852 19.8493 15.2701 20.0966 14.665 20.2527C14.0599 20.4089 13.3131 20.5 12.4376 20.5V19.1596L12.3989 19.1466ZM14.6264 11.7938C14.1629 11.7938 13.8024 11.963 13.5448 12.2883C13.2873 12.6137 13.1586 13.0822 13.1586 13.6808C13.1586 14.2794 13.3388 14.7089 13.7122 14.9561L13.7123 14.9562C13.8024 15.0082 13.8925 15.0603 13.9826 15.0993C14.0727 15.1383 14.1629 15.1644 14.253 15.1774C14.3431 15.1904 14.4204 15.2034 14.4976 15.2164H14.6779H15.9654V13.876C15.9654 13.5246 15.9397 13.2383 15.8882 13.0041C15.8367 12.7568 15.7723 12.5616 15.695 12.4055C15.6178 12.2493 15.5277 12.1322 15.4247 12.0541C15.3217 11.963 15.2315 11.9109 15.1285 11.8719C15.0255 11.8329 14.9354 11.8068 14.8453 11.8068C14.7939 11.8068 14.7468 11.8026 14.7062 11.799L14.7062 11.799L14.7062 11.799C14.6755 11.7962 14.6485 11.7938 14.6264 11.7938ZM21.7725 8.15002L22.8798 9.28222L24 8.15002L22.8669 7.00482L21.7725 8.15002ZM19.0816 8.13701L20.1888 9.2692L21.309 8.13701L20.176 6.99181L19.0816 8.13701Z"
    />
  </svg>
);
