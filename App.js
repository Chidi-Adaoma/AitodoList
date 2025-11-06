

// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import HomeScreen from './src/screens/HomeScreen';
// import AddTaskScreen from './src/screens/AddtaskScreen';

// const Stack = createStackNavigator();

// const App = () => (
//     <NavigationContainer>
//         <Stack.Navigator>
//             <Stack.Screen name="Home" component={HomeScreen} />
//             <Stack.Screen name="AddTask" component={AddTaskScreen} />
//         </Stack.Navigator>
//     </NavigationContainer>
// );

// export default App;




// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import LoginScreen from './src/screens/LoginScreen';
// import RegisterScreen from './src/screens/RegisterScreen';
// import TaskScreen from './src/screens/TaskScreen';

// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen name="Login" component={LoginScreen} />
//         <Stack.Screen name="Register" component={RegisterScreen} />
//         <Stack.Screen name="Tasks" component={TaskScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }




// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// import LoginScreen from "./src/screens/LoginScreen";
// import SignupScreen from "./src/screens/SignupScreen";
// import TaskListScreen from "./src/screens/TaskListScreen";
// import TaskInputScreen from "./src/screens/TaskInputScreen";
// import CalendarScreen from "./src/screens/CalendarScreen";

// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen name="Login" component={LoginScreen} />
//         <Stack.Screen name="Signup" component={SignupScreen} />
//         <Stack.Screen name="TaskList" component={TaskListScreen} />
//         <Stack.Screen name="TaskInput" component={TaskInputScreen} />
//         <Stack.Screen name="Calendar" component={CalendarScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }



import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/components/LoginScreen';
import RegisterScreen from './src/components/RegisterScreen';
import TaskInputScreen from './src/components/TaskInputScreen';
import TaskListScreen from './src/components/TaskListScreen';
import SplashScreenComponent from './src/components/onboard';
import OnboardingScreen from './src/components/scrn';

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import CalendarScreen from './src/components/calendar';
import TaskEditScreen from './src/components/TaskeditScreen';
import TaskDetailsScreen from './src/components/Feedbackscreen';


Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  
  // Request permissions
  async function requestPermissions() {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      await Notifications.requestPermissionsAsync();
    }
  }
  
  if (Platform.OS !== 'web') {
    requestPermissions();
  }


const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            {/* <Stack.Navigator initialRouteName="Login"> */}
            <Stack.Navigator initialRouteName="SplashScreen">
            <Stack.Screen name="SplashScreen"component={SplashScreenComponent} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }}  />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="TaskInput" component={TaskInputScreen} />
                <Stack.Screen name="TaskList" component={TaskListScreen}  options={{ headerShown: false }}   />
                <Stack.Screen name="calender" component={CalendarScreen} />
                <Stack.Screen name="EditTask" component={TaskEditScreen} />
                <Stack.Screen name="feedback" component={TaskDetailsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
