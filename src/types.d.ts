import type React from 'react';

declare module 'react' {
  // The site's CSS custom properties, set inline.
  interface CSSProperties {
    [property: `--${string}`]: string;
  }
}
