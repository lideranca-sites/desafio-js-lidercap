import { LoggerConfig, defaultLoggerConfig } from './logger-config.js';

/**
 * Logger factory for creating configured loggers
 */
export class LoggerFactory {
  static createLogger(config: Partial<LoggerConfig> = {}) {
    const finalConfig = { ...defaultLoggerConfig, ...config };
    
    return {
      debug: (message: string) => {
        if (finalConfig.level === 'debug') {
          console.log(`[DEBUG] ${message}`);
        }
      },
      info: (message: string) => {
        if (['debug', 'info'].includes(finalConfig.level)) {
          console.log(`[INFO] ${message}`);
        }
      },
      warn: (message: string) => {
        if (['debug', 'info', 'warn'].includes(finalConfig.level)) {
          console.warn(`[WARN] ${message}`);
        }
      },
      error: (message: string) => {
        console.error(`[ERROR] ${message}`);
      },
    };
  }
}
