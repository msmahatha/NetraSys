# Cookie Management System

## Usage Examples

### Basic Cookie Operations

```typescript
import { setCookie, getCookie, deleteCookie } from '@/lib/cookies';

// Set a cookie
setCookie('username', 'john_doe', {
  expires: 7, // 7 days
  secure: true,
  sameSite: 'lax'
});

// Get a cookie
const username = getCookie('username');

// Delete a cookie
deleteCookie('username');
```

### Using React Hooks

```typescript
import { useCookies, usePreference } from '@/hooks/useCookies';

function MyComponent() {
  // Simple cookie management
  const [token, setToken, removeToken] = useCookies('auth_token');
  
  // Set cookie
  setToken('abc123', { expires: 30 });
  
  // Remove cookie
  removeToken();
  
  // User preferences (auto JSON serialization)
  const [theme, setTheme] = usePreference('theme', 'dark');
  const [settings, setSettings] = usePreference('settings', {
    notifications: true,
    autoSave: true
  });
  
  return <div>Current theme: {theme}</div>;
}
```

### User Preference Storage

```typescript
import { setUserPreference, getUserPreference } from '@/lib/cookies';

// Store complex objects
setUserPreference('dashboard_layout', {
  sidebar: 'collapsed',
  theme: 'dark',
  widgets: ['chart1', 'chart2']
});

// Retrieve preferences
const layout = getUserPreference('dashboard_layout');
```

## Cookie Consent Component

The `CookieConsent` component is automatically shown to users and stores their preference:
- Appears after 1 second on first visit
- Stores consent for 365 days (accept) or 30 days (decline)
- Fully accessible with keyboard navigation
- Animated entrance/exit

## Features

✅ Type-safe cookie operations
✅ React hooks for state management
✅ Automatic JSON serialization for preferences
✅ GDPR-compliant cookie consent banner
✅ Secure by default (secure, sameSite flags)
✅ SSR-safe (checks for document availability)
✅ Fully animated UI components
