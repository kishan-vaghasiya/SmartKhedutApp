import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  Theme,
} from '@react-navigation/native';
import COLORS from './Colors';

const LightColors = {
  primary: COLORS.primary,
  background: COLORS.background,
  card: COLORS.white,
  text: COLORS.text,
  border: COLORS.border,
  notification: COLORS.Orange,
  secondary: COLORS.secondary,
};

const DarkColors = {
  primary: COLORS.primary,
  background: '#0B1220',
  card: '#0F1724',
  text: '#EAF2F7',
  border: '#1F2A36',
  notification: COLORS.Orange,
  secondary: COLORS.secondary,
};

export interface AppTheme {
  Light: Theme;
  Dark: Theme;
}

const THEME: AppTheme = {
  Light: {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      ...LightColors,
    },
  },
  Dark: {
    ...NavigationDarkTheme,
    colors: {
      ...NavigationDarkTheme.colors,
      ...DarkColors,
    },
  },
};

export default THEME;
