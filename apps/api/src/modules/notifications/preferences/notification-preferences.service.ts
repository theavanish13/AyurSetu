// AyurSetu Notification Preferences Service (AYU-BE-009-05)
// Standard: Enforces marketing opt-out preferences while guarding non-opt-outable statutory/transactional alerts.

import { Injectable, Logger } from '@nestjs/common';
import {
  NotificationChannel,
  NotificationCategory,
  UserNotificationPreferences,
} from '../interfaces/notification.interface';

@Injectable()
export class NotificationPreferencesService {
  private readonly logger = new Logger(NotificationPreferencesService.name);

  // In-memory preference cache; backed by database/redis
  private readonly preferencesStore = new Map<string, UserNotificationPreferences>();

  /**
   * Retrieves user notification preferences, falling back to secure platform defaults.
   */
  async getPreferences(userId: string): Promise<UserNotificationPreferences> {
    const existing = this.preferencesStore.get(userId);
    if (existing) {
      return existing;
    }

    // Default preferences: Transactional & statutory enabled, marketing opt-in
    const defaults: UserNotificationPreferences = {
      userId,
      emailEnabled: true,
      smsEnabled: true,
      whatsappEnabled: true,
      marketingOptOut: false,
      updatedAt: new Date().toISOString(),
    };

    this.preferencesStore.set(userId, defaults);
    return defaults;
  }

  /**
   * Updates user preferences, enforcing statutory and transactional non-opt-outable rules.
   */
  async updatePreferences(
    userId: string,
    updates: Partial<Omit<UserNotificationPreferences, 'userId' | 'updatedAt'>>,
  ): Promise<UserNotificationPreferences> {
    const current = await this.getPreferences(userId);

    const updated: UserNotificationPreferences = {
      ...current,
      ...updates,
      userId,
      updatedAt: new Date().toISOString(),
    };

    this.preferencesStore.set(userId, updated);
    this.logger.log(
      `[NotificationPreferences] Preferences updated for user=${userId} (marketingOptOut=${updated.marketingOptOut})`,
    );

    return updated;
  }

  /**
   * Checks whether a notification can be delivered based on category, channel, and user preferences.
   * Statutory Rule: TRANSACTIONAL and STATUTORY notifications CANNOT be blocked by user opt-out.
   */
  async canSend(
    userId: string,
    channel: NotificationChannel,
    category: NotificationCategory = 'TRANSACTIONAL',
  ): Promise<{ allowed: boolean; reason?: string }> {
    // 1. Transactional & Statutory communications are MANDATORY by law
    if (category === 'TRANSACTIONAL' || category === 'STATUTORY') {
      return {
        allowed: true,
        reason: 'Statutory and transactional communications are mandatory under AYUSH & TRAI regulations',
      };
    }

    // 2. Marketing / Promotional communications require explicit non-opt-out
    const prefs = await this.getPreferences(userId);

    if (prefs.marketingOptOut) {
      this.logger.log(
        `[NotificationPreferences] Suppressed MARKETING notification to user=${userId} due to global marketing opt-out`,
      );
      return {
        allowed: false,
        reason: 'User has opted out of marketing communications',
      };
    }

    // 3. Channel-specific preference check
    let channelAllowed = true;
    switch (channel) {
      case 'EMAIL':
        channelAllowed = prefs.emailEnabled;
        break;
      case 'SMS':
        channelAllowed = prefs.smsEnabled;
        break;
      case 'WHATSAPP':
        channelAllowed = prefs.whatsappEnabled;
        break;
    }

    if (!channelAllowed) {
      return {
        allowed: false,
        reason: `User has disabled the ${channel} channel for promotional messages`,
      };
    }

    return { allowed: true };
  }
}

