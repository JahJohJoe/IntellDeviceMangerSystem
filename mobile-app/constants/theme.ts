import { MD3LightTheme } from 'react-native-paper';

export const Colors = {
  primary: '#2563EB',      // Tech Blue
  secondary: '#64748B',    // Slate
  background: '#F8FAFC',   // Very Light Blue/Grey
  surface: '#FFFFFF',
  textPrimary: '#0F172A',  // Slate 900
  textSecondary: '#64748B',// Slate 500
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  border: '#E2E8F0',
};

export const Spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
};

export const BorderRadius = {
  s: 8,
  m: 12,
  l: 16,
};

export const Shadows = {
  soft: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  medium: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
  }
};

export const AppTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.surface,
    error: Colors.error,
    onSurface: Colors.textPrimary,
  },
  roundness: BorderRadius.m,
};
