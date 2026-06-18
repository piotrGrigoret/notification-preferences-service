import type { NotificationType, NotificationCategory } from './types';

const TYPE_TO_CATEGORY: Record<NotificationType, NotificationCategory> = {
  transactional: 'transactional',
  marketing: 'marketing',
};

export function categoryOf(type: NotificationType): NotificationCategory {
  return TYPE_TO_CATEGORY[type];
}