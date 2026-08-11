declare module 'react-native-linear-gradient' {
  import { Component } from 'react';
  import { ViewProps } from 'react-native';

  export interface LinearGradientProps extends ViewProps {
    colors: (string | number)[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
    locations?: number[];
    useAngle?: boolean;
    angleCenter?: { x: number; y: number };
    angle?: number;
  }

  export default class LinearGradient extends Component<LinearGradientProps> {}
}

declare module 'react-native-onboarding-swiper' {
  import { Component } from 'react';

  export interface OnboardingProps {
    pages: Array<{
      backgroundColor: string;
      image: React.ReactElement;
      title: string;
      subtitle: string;
    }>;
    onDone?: () => void;
    onSkip?: () => void;
    [key: string]: unknown;
  }

  export default class Onboarding extends Component<OnboardingProps> {}
}

declare module 'react-native-element-dropdown' {
  import { Component } from 'react';

  export interface DropdownProps<T> {
    data: T[];
    labelField: keyof T;
    valueField: keyof T;
    value?: T[keyof T];
    onChange: (item: T) => void;
    placeholder?: string;
    search?: boolean;
    style?: object;
    [key: string]: unknown;
  }

  export class Dropdown<T = Record<string, unknown>> extends Component<
    DropdownProps<T>
  > {}
}

declare module 'react-native-permissions' {
  export const PERMISSIONS: Record<string, Record<string, string>>;
  export const RESULTS: Record<string, string>;
  export function check(permission: string): Promise<string>;
  export function request(permission: string): Promise<string>;
}

declare module 'react-native-vector-icons/Ionicons' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class Icon extends Component<IconProps> {}
}

declare module 'react-native-vector-icons/MaterialIcons' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class Icon extends Component<IconProps> {}
}

declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import { Component } from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class Icon extends Component<IconProps> {}
}

declare module 'sha256' {
  function sha256(value: string): string;
  export default sha256;
}

declare module '*.png' {
  const value: number;
  export default value;
}

declare module '*.jpg' {
  const value: number;
  export default value;
}

declare module '*.webp' {
  const value: number;
  export default value;
}

declare module '*.svg' {
  import { FC } from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: FC<SvgProps>;
  export default content;
}
