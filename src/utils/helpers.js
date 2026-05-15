/**
 * Format a number with commas (e.g., 12480 → "12,480")
 */
export function formatNumber(num) {
  return num?.toLocaleString() ?? "0";
}

/**
 * Format a date string to a readable format (e.g., "May 10, 2026")
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Get initials from a full name (e.g., "Sarah Johnson" → "SJ")
 */
export function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Generate a consistent color from a string (for avatars, etc.)
 */
export function stringToColor(str) {
  const colors = [
    "#14b8a6", "#3b82f6", "#8b5cf6", "#f59e0b",
    "#ef4444", "#ec4899", "#06b6d4", "#10b981",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}
