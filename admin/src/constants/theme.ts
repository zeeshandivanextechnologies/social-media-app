export const colors = {
  primary: '#A6331B', // Kanso Terracotta Red
  primaryLight: '#C74D32',
  secondary: '#58413C',
  background: '#FFF8F5', // Kanso Warm Cream background
  backgroundWarm: '#FFF8F5',
  surface: '#FFFFFF',
  card: '#FCF2EB',
  textPrimary: '#1F1B17', // Warm Dark Brown
  textSecondary: '#58413C', // Muted Brown
  border: '#E0BFB9', // Soft Rose/Beige
  buttonText: '#FFFFFF',
  error: '#EF4444',
  success: '#10B981',
  like: '#A6331B',
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
} as const;

export const radius = {
  sm: '6px',
  md: '8px',
  lg: '16px',
  full: '9999px',
} as const;

export const fonts = {
  heading: "'Plus Jakarta Sans', system-ui, sans-serif",
  body: "'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;

export const theme = {
  colors,
  spacing,
  radius,
  fonts,
} as const;
