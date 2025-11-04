import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { HomeScreen } from "../screens/HomeScreen";
import { DetailScreen } from "../screens/DetailScreen";
import { RootStackParamList } from "../types/pokemon";

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#FF3B30",
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Pokédex",
          }}
        />
        <Stack.Screen
          name="Details"
          component={DetailScreen}
          options={({ route }) => ({
            title:
              route.params.pokemon.name.charAt(0).toUpperCase() +
              route.params.pokemon.name.slice(1),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};