// In your RtlProvider.tsx file
import React from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';

// Create rtl cache
const rtlCache = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

// Create ltr cache
const ltrCache = createCache({
  key: 'muiltr',
  stylisPlugins: [prefixer],
});

interface RtlProviderProps {
  children: React.ReactNode;
  direction: 'ltr' | 'rtl';
}

export const RtlProvider: React.FC<RtlProviderProps> = ({
  children,
  direction,
}) => {
  const cache = direction === 'rtl' ? rtlCache : ltrCache;

  return <CacheProvider value={cache}>{children}</CacheProvider>;
};
