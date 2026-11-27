import React from 'react';

export const CATEGORIES = [
  'All',
  'Coding',
  'Design',
  'Languages',
  'Music & Arts',
  'Math & Science',
  'Career & Writing',
];

export const AVATAR_COLORS = [
  '#4F46E5',
  '#D97706',
  '#059669',
  '#E11D48',
  '#0284C7',
  '#7C3AED',
  '#EA580C',
];

export function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function timeAgo(iso) {
  if (!iso) return '';
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function categoryBadgeClass(category) {
  switch (category) {
    case 'Coding':
      return 'badge-indigo';
    case 'Design':
      return 'badge-coral';
    case 'Math & Science':
      return 'badge-emerald';
    case 'Languages':
      return 'badge-amber';
    default:
      return 'badge-neutral';
  }
}

export function Avatar({ name, color = '#4F46E5', size = 36 }) {
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        background: color,
        fontSize: Math.round(size * 0.37),
      }}
    >
      {initials(name)}
    </span>
  );
}
