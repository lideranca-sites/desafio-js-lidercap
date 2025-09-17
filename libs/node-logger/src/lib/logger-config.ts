/**
 * Logger configuration interface
 */
export interface LoggerConfig {
  level: 'debug' | 'info' | 'warn' | 'error';
  format: 'json' | 'text';
  timestamp: boolean;
}

export const defaultLoggerConfig: LoggerConfig = {
  level: 'info',
  format: 'text',
  timestamp: true,
};
