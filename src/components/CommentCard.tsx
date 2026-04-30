import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Comment} from '../types';
import {COLORS, FONT_SIZE, SPACING, BORDER_RADIUS} from '../theme';

interface CommentCardProps {
  comment: Comment;
  onPress: (comment: Comment) => void;
}

const CommentCard: React.FC<CommentCardProps> = React.memo(
  ({comment, onPress}) => {
    const handlePress = React.useCallback(() => {
      onPress(comment);
    }, [comment, onPress]);

    const initial = comment.name.charAt(0).toUpperCase();

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={handlePress}
        activeOpacity={0.7}>
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.name} numberOfLines={1}>
              {comment.name}
            </Text>
            <Text style={styles.email} numberOfLines={1}>
              {comment.email}
            </Text>
            <Text style={styles.body} numberOfLines={2}>
              {comment.body}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  email: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  body: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  chevron: {
    fontSize: 24,
    color: COLORS.textTertiary,
    marginLeft: SPACING.sm,
  },
});

export default CommentCard;
