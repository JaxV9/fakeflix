import { IconName } from '../icon/icon.component';

export interface NavItem {
  label: string;
  path: string;
  icon: IconName;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Accueil', path: '/', icon: 'home' },
  { label: 'Films', path: '/films', icon: 'film' },
  { label: 'Séries', path: '/series', icon: 'film' },
  { label: 'Ma liste', path: '/ma-liste', icon: 'bookmark' },
];
