import React from 'react';
import { envConfig, isDev, isProd } from '@/lib/env';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

/**
 * Example component demonstrating how to use environment variables
 * This component shows various ways to access and use environment data
 */
const EnvExample: React.FC = () => {
  // Get the full configuration object
  const config = envConfig.getConfig();

  // Access individual values through getters
  const apiEndpoint = envConfig.apiEndpoint;
  const appName = envConfig.appName;
  const environment = envConfig.environment;

  // Use environment checks for conditional rendering
  const showDebugInfo = isDev();

  // Example API call function using environment variables
  const makeApiCall = async () => {
    try {
      const response = await fetch(envConfig.apiEndpoint, {
        headers: {
          'Authorization': `Bearer ${envConfig.apiKey}`,
          'Content-Type': 'application/json',
        },
      });
      return response.json();
    } catch (error) {
      console.error('API call failed:', error);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Environment Configuration Example</CardTitle>
          <CardDescription>
            Demonstrating how to use environment variables in your React components
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* App Information */}
          <div>
            <h3 className="font-semibold mb-2">App Information</h3>
            <div className="space-y-1 text-sm">
              <p><strong>Name:</strong> {appName}</p>
              <p><strong>Version:</strong> {envConfig.appVersion}</p>
              <p><strong>Environment:</strong> <Badge variant={isProd() ? 'default' : 'secondary'}>{environment}</Badge></p>
            </div>
          </div>

          {/* API Configuration */}
          <div>
            <h3 className="font-semibold mb-2">API Configuration</h3>
            <div className="space-y-1 text-sm">
              <p><strong>Endpoint:</strong> <code className="bg-gray-100 px-1 rounded">{apiEndpoint}</code></p>
              {showDebugInfo && (
                <p><strong>API Key:</strong> <code className="bg-gray-100 px-1 rounded">{envConfig.apiKey.substring(0, 8)}...</code></p>
              )}
            </div>
          </div>

          {/* Environment Checks */}
          <div>
            <h3 className="font-semibold mb-2">Environment Checks</h3>
            <div className="space-y-1 text-sm">
              <p><strong>Development Mode:</strong> {isDev() ? '✅ Yes' : '❌ No'}</p>
              <p><strong>Production Mode:</strong> {isProd() ? '✅ Yes' : '❌ No'}</p>
            </div>
          </div>

          {/* Debug Information (only in development) */}
          {showDebugInfo && (
            <div>
              <h3 className="font-semibold mb-2">Debug Information</h3>
              <pre className="bg-gray-100 p-2 rounded text-xs overflow-x-auto">
                {JSON.stringify(config, null, 2)}
              </pre>
            </div>
          )}

          {/* Example Usage */}
          <div>
            <h3 className="font-semibold mb-2">Example Usage in Code</h3>
            <div className="bg-gray-100 p-3 rounded text-sm">
              <pre>{`// Import the environment config
import { envConfig, isDev } from '@/lib/env';

// Use in your components
const apiUrl = envConfig.apiEndpoint;
const appName = envConfig.appName;

// Conditional logic based on environment
if (isDev()) {
  console.log('Running in development mode');
}

// Make API calls with environment variables
const response = await fetch(envConfig.apiEndpoint, {
  headers: {
    'Authorization': \`Bearer \${envConfig.apiKey}\`,
  },
});`}</pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EnvExample;