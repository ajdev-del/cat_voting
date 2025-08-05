import { useEffect } from 'react';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { useApp } from '../contexts/AppContext';
import { useCatApi } from '../hooks/useCatApi';
import { ImageCard } from './ImageCard';
import { LoadingCard, LoadingSpinner } from './LoadingSpinner';

export function Gallery() {
  const { state } = useApp();
  const { fetchImages } = useCatApi();

  useEffect(() => {
    if (state.images.length === 0) {
      fetchImages();
    }
  }, [fetchImages, state.images.length]);

  const handleRefresh = () => {
    fetchImages();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Cat Gallery
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Vote for your favorite cats! Each vote helps us understand what makes cats special.
          </p>
        </div>
        
        <button
          onClick={handleRefresh}
          disabled={state.loading}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors duration-200 font-medium"
        >
          {state.loading ? (
            <LoadingSpinner size="sm" />
          ) : (
            <ArrowPathIcon className="w-5 h-5" />
          )}
          <span>{state.loading ? 'Loading...' : 'New Cats'}</span>
        </button>
      </div>

      {!import.meta.env.VITE_CAT_API_KEY && (
        <div className="mb-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-yellow-800 dark:text-yellow-200">
            <strong>API Key Required:</strong> To use this app, you need to get a free API key from{' '}
            <a
              href="https://thecatapi.com/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              TheCatAPI
            </a>{' '}
            and add it to your environment variables as <code>VITE_CAT_API_KEY</code>.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {state.loading && state.images.length === 0
          ? Array.from({ length: 8 }).map((_, index) => (
              <LoadingCard key={index} />
            ))
          : state.images.map((image) => (
              <ImageCard key={image.id} image={image} />
            ))}
      </div>

      {state.images.length === 0 && !state.loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No cats to show right now. Click "New Cats" to load some adorable felines!
          </p>
        </div>
      )}
    </div>
  );
}