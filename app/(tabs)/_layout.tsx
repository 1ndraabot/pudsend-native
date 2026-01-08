  import { color } from "@/constants/themes";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { SplashScreen, Tabs } from "expo-router";

  import { useEffect } from "react";


  const Layouts = ()=> {
      const [loaded, err] = useFonts({
          "Poppins": require("../../assets/Poppins-Regular.ttf"),
          "Poppins-Semibold": require("../../assets/Poppins-SemiBold.ttf"),
          "Poppins-Bold": require("../../assets/Poppins-Bold.ttf"),
      });
        
      useEffect(() => {
        if (loaded || err) {
          SplashScreen.hideAsync();
        }
      }, [loaded, err]);
    
      if (!loaded && err) {
        return null;
      };

      return (
          <Tabs 
          screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: color.red,
              tabBarInactiveTintColor: color.red_60,
              sceneStyle: {
                paddingHorizontal: 20
              }
          }}
          >
            <Tabs.Screen 
            name="dashboard"
            options={{
              title: 'Home',
              tabBarIcon: ({color}) => (
                <Ionicons 
                name="home"
                size={26}
                color={color}
                />
              )
            }}
            />
            <Tabs.Screen 
            name="history"
            options={{
              title: 'History',
              tabBarIcon: ({color}) => (
                <Ionicons 
                name="list"
                size={26}
                color={color}
                />
              )
            }}
            />
            <Tabs.Screen 
            name="cart"
            options={{
              title: 'Cart',
              tabBarIcon: ({color}) => (
                <Ionicons 
                name="cart"
                size={26}
                color={color}
                />
              )
            }}
            />
          </Tabs>
      );
  }

  export default Layouts;