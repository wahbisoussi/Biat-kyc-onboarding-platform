import { NavItem } from './nav-item/nav-item';

export const adminNavItems: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'solar:atom-line-duotone',
    route: '/dashboard',
  },
];

export const clientNavItems: NavItem[] = [
  {
    navCap: 'Client Sections',
  },
  {
    displayName: 'Personal Info',
    iconName: 'solar:user-circle-line-duotone',
    route: '/client/personal-info',
  },
  {
    displayName: 'Professional Info',
    iconName: 'solar:user-circle-line-duotone',
    route: '/client/professional-info',
  },
  {
    displayName: 'Contact Details',
    iconName: 'solar:phone-line-duotone',
    route: '/client/contact-details',
  },
  {
    displayName: 'Document Upload',
    iconName: 'solar:document-add-line-duotone',
    route: '/client/document-upload',
  },
];
