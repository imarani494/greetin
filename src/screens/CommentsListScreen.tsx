import React, {useCallback, useMemo} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  Text,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useComments} from '../hooks/useComments';
import {Comment} from '../types';
import CommentCard from '../components/CommentCard';
import FullScreenLoader from '../components/FullScreenLoader';
import ErrorView from '../components/ErrorView';
import ListFooterLoader from '../components/ListFooterLoader';
import EmptyState from '../components/EmptyState';
import {COLORS, FONT_SIZE, SPACING} from '../theme';

interface CommentsListScreenProps {
  navigation: any;
}

const CommentsListScreen: React.FC<CommentsListScreenProps> = ({navigation}) => {
  const {
    comments,
    loading,
    loadingMore,
    error,
    refreshing,
    loadMore,
    retry,
    onRefresh,
  } = useComments();

  const handleCommentPress = useCallback(
    (comment: Comment) => {
      navigation.navigate('CommentDetail', {comment});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: Comment}) => (
      <CommentCard comment={item} onPress={handleCommentPress} />
    ),
    [handleCommentPress],
  );

  const keyExtractor = useCallback(
    (item: Comment) => item.id.toString(),
    [],
  );

  const renderFooter = useCallback(() => {
    if (loadingMore) {
      return <ListFooterLoader />;
    }
    return null;
  }, [loadingMore]);

  const renderEmpty = useCallback(() => {
    if (!loading && !error) {
      return <EmptyState />;
    }
    return null;
  }, [loading, error]);

  const refreshControl = useMemo(
    () => (
      <RefreshControl
        refreshing={refreshing}
        onRefresh={onRefresh}
        colors={[COLORS.primary]}
        tintColor={COLORS.primary}
      />
    ),
    [refreshing, onRefresh],
  );

  if (loading) {
    return <FullScreenLoader />;
  }

  if (error && comments.length === 0) {
    return <ErrorView message={error} onRetry={retry} />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💬 Comments</Text>
        <Text style={styles.headerSubtitle}>
          {comments.length} comments loaded
        </Text>
      </View>
      <FlatList
        data={comments}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        refreshControl={refreshControl}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textTertiary,
    marginTop: 2,
  },
  listContent: {
    paddingVertical: SPACING.sm,
    flexGrow: 1,
  },
});

export default CommentsListScreen;
