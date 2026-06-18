// --- Каналы доставки ---
export const CHANNELS = ['email', 'sms', 'push', 'messenger'] as const;
export type Channel = (typeof CHANNELS)[number];

// --- Типы уведомлений ---
export const NOTIFICATION_TYPES = ['transactional', 'marketing'] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

// --- Регионы (для глобальных политик) ---
export const REGIONS = ['EU', 'US', 'OTHER'] as const;
export type Region = (typeof REGIONS)[number];

// --- Категория: важна для quiet hours ---
// (транзакционные могут проходить в тихие часы, маркетинговые — нет)
export type NotificationCategory = 'transactional' | 'marketing';


// --- Тихие часы ---
export interface QuietHours {
  start: string; // 'HH:mm' в локальном времени юзера, напр. '22:00'
  end: string;   // 'HH:mm', напр. '08:00'
}

// --- Настройки уровня юзера ---
export interface UserSettings {
  userId: string;
  timezone: string;             // IANA-строка, напр. 'Europe/Tallinn'
  quietHours: QuietHours | null;
}

// --- Одна личная настройка: тип+канал вкл/выкл ---
export interface Preference {
  notificationType: NotificationType;
  channel: Channel;
  enabled: boolean;
}

// --- Глобальная политика (запрет) ---
export interface GlobalPolicy {
  notificationType: NotificationType;
  channel: Channel;
  region: Region;
  effect: 'deny';               // пока только deny
}




// --- Результат проверки "можно ли слать" ---
export type Decision = 'allow' | 'deny';

export type DecisionReason =
  | 'allowed'
  | 'blocked_by_global_policy'
  | 'quiet_hours'
  | 'disabled_by_user'
  | 'disabled_by_default';

export interface EvaluationResult {
  decision: Decision;
  reason: DecisionReason;
}