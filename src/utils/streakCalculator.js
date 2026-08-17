// src/utils/streakCalculator.js

// Helper to get YYYY-MM-DD string
function formatISO(date) {
  return date.toISOString().split("T")[0];
}

// Helper to get date X days ago
function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return formatISO(d);
}

export function calculateStreak(logDates) {
  if (!logDates || logDates.length === 0) return 0;

  // Sort newest first
  const sorted = [...logDates].sort().reverse();

  // A streak is only "active" if the last log was today or yesterday.
  // If the last log was 3 days ago, the streak is broken (0).
  const today = formatISO(new Date());
  const yesterday = daysAgo(1);

  if (sorted[0] !== today && sorted[0] !== yesterday) {
    return 0;
  }

  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    const curr = new Date(sorted[i]);
    const prev = new Date(sorted[i + 1]);

    // Calculate difference in days
    const diffTime = curr - prev;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++;
    } else {
      break; // Gap found, streak ends
    }
  }
  return streak;
}