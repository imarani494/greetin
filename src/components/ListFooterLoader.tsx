import React from 'react';
import {View, ActivityIndicator, StyleSheet} from 'react-native';
import {COLORS, SPACING} from '../theme';

const ListFooterLoader: React.FC = React.memo(() => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color={COLORS.primary} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.xl,
    alignItems: 'center',
  },
});

export default ListFooterLoader;
