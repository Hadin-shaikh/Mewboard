/**
 * Time-based utilities for greetings and scheduling
 */

export function getGreeting(): string {
  const hour = new Date().getHours();
  
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export function getCurrentDate(): string {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

export function getCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

export function isToday(dateString: string): boolean {
  return dateString === getCurrentDate();
}

export function daysSince(dateString: string): number {
  const past = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - past.getTime());
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}