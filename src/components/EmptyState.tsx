import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, FONT_SIZE, SPACING} from '../theme';

const EmptyState: React.FC = React.memo(() => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>💬</Text>
      <Text style={styles.title}>No Comments Found</Text>
      <Text style={styles.subtitle}>Pull down to refresh</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  icon: {
    fontSize: 48,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
});

export default EmptyState;
