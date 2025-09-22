// App.tsx
import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import RootNavigator from "./src/navigation/RootNavigator";

 

  export default function App() {
    const fontsLoaded = true; // useCustomFonts() fonksiyonunu burada kullanabilirsiniz
  
    if (!fontsLoaded) {
      return null; // fontlar yüklenene kadar boş ekran
    }
  
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
  }
