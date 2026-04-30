import React from 'react';
import {View, ActivityIndicator, Text, StyleSheet} from 'react-native';
import {COLORS, FONT_SIZE, SPACING} from '../theme';

const FullScreenLoader: React.FC = React.memo(() => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.text}>Loading comments...</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  text: {
    marginTop: SPACING.lg,
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },
});

export default FullScreenLoader;
