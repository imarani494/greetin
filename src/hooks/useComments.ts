import {useState, useEffect, useCallback, useRef} from 'react';
import {Comment} from '../types';
import {fetchComments} from '../api/commentsApi';

const PAGE_LIMIT = 10;

interface UseCommentsReturn {
  comments: Comment[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  refreshing: boolean;
  hasMore: boolean;
  loadMore: () => void;
  retry: () => void;
  onRefresh: () => void;
}

export const useComments = (): UseCommentsReturn => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const isFetching = useRef<boolean>(false);

  const loadComments = useCallback(
    async (pageNum: number, isRefresh: boolean = false) => {
      if (isFetching.current) {
        return;
      }
      isFetching.current = true;

      try {
        if (pageNum === 1 && !isRefresh) {
          setLoading(true);
        } else if (pageNum > 1) {
          setLoadingMore(true);
        }

        setError(null);
        const data = await fetchComments(pageNum, PAGE_LIMIT);

        if (data.length < PAGE_LIMIT) {
          setHasMore(false);
        }

        if (isRefresh || pageNum === 1) {
          setComments(data);
        } else {
          setComments(prev => [...prev, ...data]);
        }

        setPage(pageNum);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong';
        setError(message);
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
        isFetching.current = false;
      }
    },
    [],
  );

  useEffect(() => {
    loadComments(1);
    return () => {
      isFetching.current = false;
    };
  }, [loadComments]);

  const loadMore = useCallback(() => {
    if (!loadingMore && hasMore && !isFetching.current) {
      loadComments(page + 1);
    }
  }, [loadingMore, hasMore, page, loadComments]);

  const retry = useCallback(() => {
    setHasMore(true);
    loadComments(1);
  }, [loadComments]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setHasMore(true);
    loadComments(1, true);
  }, [loadComments]);

  return {
    comments,
    loading,
    loadingMore,
    error,
    refreshing,
    hasMore,
    loadMore,
    retry,
    onRefresh,
  };
};
