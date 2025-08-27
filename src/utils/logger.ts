import log from 'loglevel';

// Configure log level based on environment
log.setLevel(process.env.NODE_ENV === 'production' ? log.levels.INFO : log.levels.DEBUG);

// Create a wrapper with similar API to Winston for easier migration
const logger = {
  debug: (message: string, meta?: any) => {
    const timestamp = new Date().toISOString();
    if (meta) {
      log.debug(`[${timestamp}] ${message}`, meta);
    } else {
      log.debug(`[${timestamp}] ${message}`);
    }
  },

  info: (message: string, meta?: any) => {
    const timestamp = new Date().toISOString();
    if (meta) {
      log.info(`[${timestamp}] ${message}`, meta);
    } else {
      log.info(`[${timestamp}] ${message}`);
    }
  },

  warn: (message: string, meta?: any) => {
    const timestamp = new Date().toISOString();
    if (meta) {
      log.warn(`[${timestamp}] ${message}`, meta);
    } else {
      log.warn(`[${timestamp}] ${message}`);
    }
  },

  error: (message: string, meta?: any) => {
    const timestamp = new Date().toISOString();
    if (meta) {
      log.error(`[${timestamp}] ${message}`, meta);
    } else {
      log.error(`[${timestamp}] ${message}`);
    }
    
    // Optional: You could integrate with error tracking services here
    // if (window.errorTrackingService && meta?.error) {
    //   window.errorTrackingService.captureException(meta.error);
    // }
  }
};

// For compatibility with any express/morgan integration you might have
export const stream = {
  write: (message: string) => {
    logger.info(message.trim());
  },
};

export default logger;