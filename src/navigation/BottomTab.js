import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../theme/Colors';
import { scale, moderateScale, verticalScale } from '../utils/Scalling';
import Home from '../screen/Home/Home';
import AllProduct from '../screen/Product/AllProduct';
import Profile from '../screen/Profile/Profile';
import MarketplaceCategories from '../screen/Marketplacecategories/Marketplacecategories'
import News from '../screen/News/News';
import CropDiseaseScanner from '../screen/CropScanner/CropDiseaseScanner';

const Tab = createBottomTabNavigator();

export default function BottomTab() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'CropScanner') {
                        iconName = focused ? 'camera' : 'camera-outline';
                    } else if (route.name === 'AllProduct') {
                        iconName = focused ? 'cash' : 'cash-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }
                    else if (route.name === 'MarketplaceCategories') {
                        iconName = focused ? 'cart' : 'cart-outline';
                    }
                    else if (route.name === 'News') {
                        iconName = focused ? 'newspaper' : 'newspaper-outline';
                    }

                    return <Icon name={iconName} size={moderateScale(24)} color={color} />;
                },
                tabBarStyle: {
                    height: verticalScale(70),
                    paddingBottom: verticalScale(5),
                    paddingTop: verticalScale(5),
                    backgroundColor: COLORS.white,
                    borderTopWidth: 0,
                    borderTopLeftRadius: moderateScale(20),
                    borderTopRightRadius: moderateScale(20),
                    elevation: 10,
                    shadowColor: COLORS.black,
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.1,
                    shadowRadius: moderateScale(10),
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                },
                tabBarLabelStyle: {
                    fontSize: moderateScale(12),
                    fontWeight: '600',
                    marginTop: verticalScale(2),
                },
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.lightGrey,
            })}
        >
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="CropScanner" component={CropDiseaseScanner} />
            <Tab.Screen name="AllProduct" component={AllProduct} options={{ tabBarLabel: 'Product' }} />
            <Tab.Screen name="MarketplaceCategories" component={MarketplaceCategories} options={{ tabBarLabel: 'Market' }} />
            {/* <Tab.Screen name="News" component={News} options={{ tabBarLabel: 'News' }} /> */}
            <Tab.Screen name="Profile" component={Profile} />
        </Tab.Navigator>
    );
}
