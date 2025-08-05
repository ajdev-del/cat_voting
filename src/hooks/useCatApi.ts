import { useCallback } from 'react';
import { useApp } from '../contexts/AppContext';
import { catApi, CatApiError } from '../services/catApi';
import { CatImage, Vote } from '../types';

export function useCatApi() {
  const { state, dispatch } = useApp();

  const addToast = useCallback((type: 'success' | 'error' | 'info' | 'warning', title: string, message?: string) => {
    const id = Date.now().toString();
    dispatch({
      type: 'ADD_TOAST',
      payload: { id, type, title, message },
    });
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 5000);
  }, [dispatch]);

  const fetchImages = useCallback(async (limit: number = 10) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const images: CatImage[] = await catApi.fetchImages(limit);
      dispatch({ type: 'SET_IMAGES', payload: images });
      addToast('success', 'New cats loaded!', `Fetched ${images.length} adorable cats`);
    } catch (error) {
      const message = error instanceof CatApiError ? error.message : 'Failed to fetch cat images';
      addToast('error', 'Oops!', message);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [dispatch, addToast]);

  const vote = useCallback(async (imageId: string, value: 1 | -1) => {
    try {
      const response = await catApi.vote(imageId, state.subId, value);
      dispatch({
        type: 'UPDATE_IMAGE_VOTE',
        payload: { id: imageId, vote: value, score: response.id },
      });
      addToast('success', value === 1 ? '👍 Upvoted!' : '👎 Downvoted!', 'Your vote has been recorded');
    } catch (error) {
      const message = error instanceof CatApiError ? error.message : 'Failed to submit vote';
      addToast('error', 'Vote failed', message);
    }
  }, [state.subId, dispatch, addToast]);

  const fetchUserVotes = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const votes: Vote[] = await catApi.fetchUserVotes(state.subId);
      dispatch({ type: 'SET_VOTES', payload: votes });
    } catch (error) {
      const message = error instanceof CatApiError ? error.message : 'Failed to fetch your votes';
      addToast('error', 'Could not load votes', message);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.subId, dispatch, addToast]);

  return {
    fetchImages,
    vote,
    fetchUserVotes,
  };
}