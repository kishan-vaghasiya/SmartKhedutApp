import { ReactNode } from 'react';
import { Strings, LanguageCode } from '../localization/strings';

export interface LanguageContextValue {
  language: string;
  strings: Strings;
  changeLanguage: (languageCode: string) => Promise<boolean>;
  setLanguageSelected: (languageCode: string) => Promise<boolean>;
  skipLanguageSelection: () => Promise<boolean>;
  resetLanguage: () => Promise<boolean>;
  isLanguageSelected: boolean;
  isLoading: boolean;
}

export interface LocationData {
  success?: boolean;
  city?: string;
  state?: string;
  country?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  error?: string;
}

export interface WeatherData {
  current_weather?: {
    temperature?: number;
    windspeed?: number;
    weathercode?: number;
    time?: string;
  };
  hourly?: {
    time?: string[];
    temperature_2m?: number[];
    precipitation_probability?: number[];
    weathercode?: number[];
  };
  [key: string]: unknown;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type ImageAsset = {
  uri: string;
  type?: string;
  name?: string;
};

export interface DropdownItem {
  label: string;
  value: string;
}

export interface ChildrenProps {
  children: ReactNode;
}
