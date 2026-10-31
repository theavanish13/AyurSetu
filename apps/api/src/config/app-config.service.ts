// AyurSetu Typed AppConfigService with Dynamic Runtime Configuration Reloading
// Standard: Type-safe config access with dynamic non-sensitive runtime flag modification and change event subscription.

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  AppConfig,
  DatabaseConfig,
  RedisConfig,
  JwtConfig,
  S3Config,
  RazorpayConfig,
  RegulatoryConfig,
  RuntimeConfig,
  NonSensitiveRuntimeFlagKey,
} from './env.interface';
import { PlatformConfig } from './configuration';

export type FlagChangeCallback<T> = (newValue: T, oldValue: T) => void;

@Injectable()
export class AppConfigService {
  private readonly logger = new Logger(AppConfigService.name);
  private runtimeFlags: RuntimeConfig;
  private readonly flagListeners = new Map<
    NonSensitiveRuntimeFlagKey,
    Set<FlagChangeCallback<any>>
  >();

  constructor(
    private readonly configService: ConfigService<PlatformConfig, true>,
  ) {
    // Initialize dynamic runtime flags snapshot from static environment
    const initialRuntime = this.configService.get<RuntimeConfig>('runtime', {
      infer: true,
    });
    this.runtimeFlags = { ...initialRuntime };
  }

  // --- Strongly-Typed Namespace Getters ---

  get app(): AppConfig {
    return this.configService.get<AppConfig>('app', { infer: true });
  }

  get database(): DatabaseConfig {
    return this.configService.get<DatabaseConfig>('database', { infer: true });
  }

  get redis(): RedisConfig {
    return this.configService.get<RedisConfig>('redis', { infer: true });
  }

  get jwt(): JwtConfig {
    return this.configService.get<JwtConfig>('jwt', { infer: true });
  }

  get s3(): S3Config {
    return this.configService.get<S3Config>('s3', { infer: true });
  }

  get razorpay(): RazorpayConfig {
    return this.configService.get<RazorpayConfig>('razorpay', { infer: true });
  }

  get regulatory(): RegulatoryConfig {
    return this.configService.get<RegulatoryConfig>('regulatory', {
      infer: true,
    });
  }

  get runtime(): Readonly<RuntimeConfig> {
    return Object.freeze({ ...this.runtimeFlags });
  }

  // --- Environment Helper Properties ---

  get isProduction(): boolean {
    return this.app.nodeEnv === 'production';
  }

  get isDevelopment(): boolean {
    return this.app.nodeEnv === 'development';
  }

  get isTest(): boolean {
    return this.app.nodeEnv === 'test';
  }

  // --- Generic Config Getter ---

  get<T = any>(key: string): T {
    return this.configService.get<T>(key as any);
  }

  // --- Dynamic Configuration Reloading for Non-Sensitive Runtime Flags ---

  /**
   * Safely updates a non-sensitive runtime flag in memory.
   * Emits change events to registered subscribers.
   * Throws an error if a sensitive key is targeted.
   */
  updateRuntimeFlag<K extends NonSensitiveRuntimeFlagKey>(
    key: K,
    value: RuntimeConfig[K],
  ): void {
    const validRuntimeKeys: NonSensitiveRuntimeFlagKey[] = [
      'maintenanceMode',
      'registrationOpen',
      'dynamicPricing',
      'logLevel',
      'rateLimitTtl',
      'rateLimitLimit',
    ];

    if (!validRuntimeKeys.includes(key)) {
      throw new Error(
        `[SECURITY] Unauthorized dynamic reload: Flag "${String(key)}" is sensitive or unrecognized. ` +
          `Only non-sensitive runtime flags can be modified dynamically.`,
      );
    }

    const oldValue = this.runtimeFlags[key];
    if (oldValue === value) {
      return;
    }

    this.runtimeFlags[key] = value;
    this.logger.log(
      `[DYNAMIC CONFIG] Runtime flag "${String(key)}" reloaded: ${JSON.stringify(oldValue)} -> ${JSON.stringify(value)}`,
    );

    // Notify registered listeners
    const listeners = this.flagListeners.get(key);
    if (listeners && listeners.size > 0) {
      for (const listener of listeners) {
        try {
          listener(value, oldValue);
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err);
          this.logger.error(
            `Error executing listener for runtime flag "${String(key)}": ${message}`,
          );
        }
      }
    }
  }

  /**
   * Subscribes to changes on a specific runtime flag.
   * Returns an unsubscribe function to remove the listener.
   */
  onRuntimeFlagChange<K extends NonSensitiveRuntimeFlagKey>(
    key: K,
    listener: FlagChangeCallback<RuntimeConfig[K]>,
  ): () => void {
    if (!this.flagListeners.has(key)) {
      this.flagListeners.set(key, new Set());
    }

    const listeners = this.flagListeners.get(key)!;
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  }

  /**
   * Returns a snapshot of all active runtime flags.
   */
  getAllRuntimeFlags(): Readonly<RuntimeConfig> {
    return Object.freeze({ ...this.runtimeFlags });
  }

  /**
   * Retrieves a specific runtime flag value.
   */
  getRuntimeFlag<K extends NonSensitiveRuntimeFlagKey>(
    key: K,
  ): RuntimeConfig[K] {
    return this.runtimeFlags[key];
  }
}

