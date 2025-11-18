import { useState, useCallback, useEffect } from 'react';
import { setCookie, getCookie, deleteCookie, CookieOptions } from '@/lib/cookies';

/**
 * React hook for managing cookies
 */
export const useCookies = (key: string, defaultValue?: string) => {
  const [value, setValue] = useState<string | null>(() => {
    return getCookie(key) || defaultValue || null;
  });

  const updateCookie = useCallback(
    (newValue: string, options?: CookieOptions) => {
      setCookie(key, newValue, options);
      setValue(newValue);
    },
    [key]
  );

  const removeCookie = useCallback(
    (options?: Pick<CookieOptions, 'path' | 'domain'>) => {
      deleteCookie(key, options);
      setValue(null);
    },
    [key]
  );

  useEffect(() => {
    const currentValue = getCookie(key);
    if (currentValue !== value) {
      setValue(currentValue);
    }
  }, [key]);

  return [value, updateCookie, removeCookie] as const;
};

/**
 * Hook for managing user preferences in cookies
 */
export const usePreference = <T = any>(key: string, defaultValue: T) => {
  const [preference, setPreferenceState] = useState<T>(() => {
    const stored = getCookie(`pref_${key}`);
    if (stored) {
      try {
        return JSON.parse(stored) as T;
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  });

  const setPreference = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setPreferenceState((prev) => {
        const valueToStore = typeof newValue === 'function' 
          ? (newValue as (prev: T) => T)(prev) 
          : newValue;
        
        setCookie(`pref_${key}`, JSON.stringify(valueToStore), {
          expires: 365,
          secure: true,
          sameSite: 'lax',
        });
        
        return valueToStore;
      });
    },
    [key]
  );

  const clearPreference = useCallback(() => {
    deleteCookie(`pref_${key}`);
    setPreferenceState(defaultValue);
  }, [key, defaultValue]);

  return [preference, setPreference, clearPreference] as const;
};
