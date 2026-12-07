import type { NavItem } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home',       href: '#top',        id: 'top' },
  { label: 'About',      href: '#about',      id: 'about' },
  { label: 'Expertise',  href: '#expertise',  id: 'expertise' },
  { label: 'Projects',   href: '#work',       id: 'work' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Process',    href: '#process',    id: 'process',  mobileOnly: true },
  { label: 'Activity',   href: '#code',       id: 'code',     mobileOnly: true },
  { label: 'Contact',    href: '#contact',    id: 'contact',  mobileOnly: true },
];

export const desktopNav = navigation.filter((n) => !n.mobileOnly);
