import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTab from '../navigation/BottomTab';
import Splash from '../screen/Authentication/Splash';
import LanguageSelect from '../screen/Authentication/LanguageSelect';
import Login from '../screen/Authentication/Login';
import Register from '../screen/Authentication/Register';
import ProductDetails from '../screen/Product/ProductDetails';
import AddPost from '../screen/Product/AddPost';
import CommunityPostDetails from '../screen/CropScanner/CommunityPostDetails';
import Marketplacelistings from '../screen/Marketplacecategories/Marketplacelistings'
import AddPostCommunity from '../screen/CropScanner/AddPostCommunity';
import MandiYardListScreen from '../screen/../screen/MarketingYard/Mandiyardlistscreen'
import Mandiyarddetailscreen from '../screen/../screen/MarketingYard/Mandiyarddetailscreen'
import CropDiseaseResult from '../screen/CropScanner/CropDiseaseResult';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BottomTab" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="LanguageSelect" component={LanguageSelect} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="BottomTab" component={BottomTab} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="AddPost" component={AddPost} />
        <Stack.Screen name="CommunityPostDetails" component={CommunityPostDetails} />
        <Stack.Screen name="MarketplaceListings" component={Marketplacelistings} />
        <Stack.Screen name="AddPostCommunity" component={AddPostCommunity} />
        <Stack.Screen name="MandiYardList" component={MandiYardListScreen} />
        <Stack.Screen name="MandiYardDetails" component={Mandiyarddetailscreen} />
        <Stack.Screen name="CropDiseaseResult" component={CropDiseaseResult} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;
