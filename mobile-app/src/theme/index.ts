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
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 6,
  md: 8,
  lg: 16,
  full: 9999,
};

export const fontFamilies = {
  headingBold: 'PlusJakartaSans_700Bold',
  headingSemiBold: 'PlusJakartaSans_600SemiBold',
  body: 'Inter_400Regular',
  mono: 'JetBrainsMono_500Medium',
};

export const typography = {
  splashTitle: {
    fontSize: 30,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: -0.75,
  },
  h1: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
    letterSpacing: -0.25,
  },
  brandHeader: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  caption: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  mono: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
};

export const shadows = {
  input: {
    shadowColor: '#58413C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  button: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  buttonSecondary: {
    shadowColor: '#1F1B17',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
};
