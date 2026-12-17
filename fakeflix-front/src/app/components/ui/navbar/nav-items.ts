import { IconName } from '../icon/icon.component';

export interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  // The page does not exist yet: the item is shown but cannot be followed
  disabled?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Accueil', path: '/', icon: 'home' },
  { label: 'Films', path: '/films', icon: 'film', disabled: true },
  { label: 'Séries', path: '/series', icon: 'film', disabled: true },
  { label: 'Ma liste', path: '/ma-liste', icon: 'bookmark', disabled: true },
];
