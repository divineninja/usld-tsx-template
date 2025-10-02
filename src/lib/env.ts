/**
 * Environment configuration utility
 * Provides type-safe access to environment variables with validation and fallbacks
 */

interface AppConfig {
  apiEndpoint: string;
  apiKey: string;
  appName: string;
  appVersion: string;
  environment: string;
  isDevelopment: boolean;
  isProduction: boolean;
}

class EnvironmentConfig {
  private static instance: EnvironmentConfig;
  private config: AppConfig;

  private constructor() {
    this.config = this.loadConfig();
  }

  public static getInstance(): EnvironmentConfig {
    if (!EnvironmentConfig.instance) {
      EnvironmentConfig.instance = new EnvironmentConfig();
    }
    return EnvironmentConfig.instance;
  }

  private loadConfig(): AppConfig {
    const env = import.meta.env;

    // Validate required environment variables
    this.validateRequiredEnvVars();

    return {
      apiEndpoint: env.VITE_API_ENDPOINT,
      apiKey: env.VITE_API_KEY,
      appName: env.VITE_APP_NAME || 'Automotive Services',
      appVersion: env.VITE_APP_VERSION || '1.0.0',
      environment: env.VITE_ENVIRONMENT || env.MODE || 'development',
      isDevelopment: env.DEV,
      isProduction: env.PROD,
    };
  }

  private validateRequiredEnvVars(): void {
    const requiredVars = ['VITE_API_ENDPOINT', 'VITE_API_KEY'];
    const missingVars = requiredVars.filter(
      (varName) => !import.meta.env[varName as keyof ImportMetaEnv]
    );

    if (missingVars.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missingVars.join(', ')}`
      );
    }
  }

  public getConfig(): AppConfig {
    return { ...this.config };
  }

  public get apiEndpoint(): string {
    return this.config.apiEndpoint;
  }

  public get apiKey(): string {
    return this.config.apiKey;
  }

  public get appName(): string {
    return this.config.appName;
  }

  public get appVersion(): string {
    return this.config.appVersion;
  }

  public get environment(): string {
    return this.config.environment;
  }

  public get isDevelopment(): boolean {
    return this.config.isDevelopment;
  }

  public get isProduction(): boolean {
    return this.config.isProduction;
  }

  /**
   * Get an environment variable with optional fallback
   */
  public getEnvVar(key: keyof ImportMetaEnv, fallback?: string): string {
    const value = import.meta.env[key];
    if (value === undefined && fallback === undefined) {
      throw new Error(`Environment variable ${key} is not defined and no fallback provided`);
    }
    return value || fallback || '';
  }

  /**
   * Check if we're running in development mode
   */
  public static isDev(): boolean {
    return import.meta.env.DEV;
  }

  /**
   * Check if we're running in production mode
   */
  public static isProd(): boolean {
    return import.meta.env.PROD;
  }
}

// Export singleton instance
export const envConfig = EnvironmentConfig.getInstance();

// Export static methods for convenience
export const { isDev, isProd } = EnvironmentConfig;

// Export the class for testing purposes
export { EnvironmentConfig };

// Type exports
export type { AppConfig };