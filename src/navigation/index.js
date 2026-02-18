import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ProductsScreen, ProductDetailsScreen, CartScreen, FavouritesScreen } from '../screens';

const Stack = createStackNavigator();

const AppNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Products" component={ProductsScreen} />
            <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Favourites" component={FavouritesScreen} />
        </Stack.Navigator>
    );
};

export default AppNavigator;
