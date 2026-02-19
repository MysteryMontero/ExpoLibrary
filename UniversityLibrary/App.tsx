import React, { Suspense } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import { BookProvider } from './src/context/BookContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <BookProvider>
      <NavigationContainer>
        <Suspense 
          fallback={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color="#0000ff" />
            </View>
          }
        >
          <RootNavigator />
        </Suspense>
      </NavigationContainer>
    </BookProvider>
  );
}