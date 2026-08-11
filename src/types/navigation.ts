import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

export type Product = {
  id?: string | number;
  name?: string;
  title?: string;
  price?: string | number;
  description?: string;
  image?: string;
  images?: string[];
  [key: string]: unknown;
};

export type CommunityPost = {
  id?: string | number;
  title?: string;
  content?: string;
  image?: string;
  author?: string;
  [key: string]: unknown;
};

export type CropDiseaseResult = {
  disease?: string;
  confidence?: number;
  treatment?: string;
  [key: string]: unknown;
};

export type MarketplaceCategory = {
  id?: string | number;
  name?: string;
  title?: string;
  icon?: string;
  [key: string]: unknown;
};

export type RootStackParamList = {
  Splash: undefined;
  LanguageSelect: undefined;
  Login:
    | {
        prefillMobile?: string;
        prefillPassword?: string;
        message?: string;
      }
    | undefined;
  Register: undefined;
  BottomTab: undefined;
  ProductDetails: { product: Product };
  AddPost: undefined;
  CommunityPostDetails: { post: CommunityPost };
  MarketplaceListings: {
    category: MarketplaceCategory;
    listings?: unknown[];
  };
  AddPostCommunity: undefined;
  MandiYardList: undefined;
  MandiYardDetails: undefined;
  CropDiseaseResult: {
    result?: CropDiseaseResult;
    imageUri?: string | null;
  };
  AllBeansPrice: undefined;
  MandiRatesModule: undefined;
  Help: undefined;
  Contact: undefined;
  Rate: undefined;
  EditProfile: undefined;
  ForgotPassword: undefined;
  AddAgriMarketplace: undefined;
  Notification: undefined;
  Privacy: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  GovtSchemesModule: undefined;
  AllProduct: undefined;
  MarketplaceCategories: undefined;
  Profile: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type BottomTabScreenPropsType<T extends keyof BottomTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
