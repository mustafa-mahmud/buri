import { SplashScreen, Stack } from 'expo-router';
import './../global.css';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    'Ghastly Panic': require('./../assets/fonts/Ghastly Panic.ttf'),
    underdog: require('./../assets/fonts/Underdog-Regular.ttf'),
    Insanibc: require('./../assets/fonts/Insanibc.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);
  ///////////////////////////////////////////////
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default RootLayout;
