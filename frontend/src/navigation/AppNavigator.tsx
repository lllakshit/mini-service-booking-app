import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BookingConfirmationScreen from "../screens/BookingConfirmationScreen";
import BookingFormScreen from "../screens/BookingFormScreen";
import HomeScreen from "../screens/HomeScreen";
import type { RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          contentStyle: {
            backgroundColor: "#f8fafc"
          },
          headerTitleStyle: {
            fontWeight: "700"
          }
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Services" }} />
        <Stack.Screen
          name="BookingForm"
          component={BookingFormScreen}
          options={{ title: "Book Service" }}
        />
        <Stack.Screen
          name="BookingConfirmation"
          component={BookingConfirmationScreen}
          options={{ title: "Confirmation", headerBackVisible: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

