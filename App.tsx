import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import CommentsListScreen from './src/screens/CommentsListScreen';

const App = () => {

  const mockNavigation = {
    navigate: (screen: string, params?: any) => {
      console.log(`Navigate to ${screen}`, params);
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      <CommentsListScreen navigation={mockNavigation} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;
