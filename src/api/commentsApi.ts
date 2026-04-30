import {Comment} from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchComments = async (
  page: number,
  limit: number = 10,
): Promise<Comment[]> => {
  const response = await fetch(
    `${BASE_URL}/comments?_page=${page}&_limit=${limit}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: Comment[] = await response.json();
  return data;
};
