import { useEffect, useState } from 'react';
import { HandThumbUpIcon, HandThumbDownIcon } from '@heroicons/react/24/solid';
import { useApp } from '../contexts/AppContext';
import { useCatApi } from '../hooks/useCatApi';
import { LoadingSpinner } from './LoadingSpinner';
import { Vote } from '../types';

export function MyVotes() {
  const { state } = useApp();
  const { fetchUserVotes } = useCatApi();
  const [filter, setFilter] = useState<'all' | 'up' | 'down'>('all');

  useEffect(() => {
    fetchUserVotes();
  }, [fetchUserVotes]);

  const filteredVotes = state.votes.filter(vote => {
    if (filter === 'all') return true;
    if (filter === 'up') return vote.value === 1;
    if (filter === 'down') return vote.value === -1;
    return true;
  });

  const upVotes = state.votes.filter(vote => vote.value === 1).length;
  const downVotes = state.votes.filter(vote => vote.value === -1).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          My Votes
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Here are all the cats you've voted on. You've cast {state.votes.length} votes total.
        </p>
      </div>

      {state.loading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <HandThumbUpIcon className="w-4 h-4 text-green-500" />
                <span>{upVotes} upvotes</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <HandThumbDownIcon className="w-4 h-4 text-red-500" />
                <span>{downVotes} downvotes</span>
              </div>
            </div>

            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                All ({state.votes.length})
              </button>
              <button
                onClick={() => setFilter('up')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  filter === 'up'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Upvoted ({upVotes})
              </button>
              <button
                onClick={() => setFilter('down')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  filter === 'down'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Downvoted ({downVotes})
              </button>
            </div>
          </div>

          {filteredVotes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                {state.votes.length === 0
                  ? "You haven't voted on any cats yet. Go to the gallery and start voting!"
                  : `No ${filter === 'up' ? 'upvoted' : 'downvoted'} cats to show.`}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVotes.map((vote) => (
                <VoteCard key={vote.id} vote={vote} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function VoteCard({ vote }: { vote: Vote }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!vote.image) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-gray-700">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-600" />
        )}
        {imageError ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 dark:text-gray-400">Image not available</p>
          </div>
        ) : (
          <img
            src={vote.image.url}
            alt="Voted cat"
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center">
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
            vote.value === 1
              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
          }`}>
            {vote.value === 1 ? (
              <HandThumbUpIcon className="w-4 h-4" />
            ) : (
              <HandThumbDownIcon className="w-4 h-4" />
            )}
            <span>{vote.value === 1 ? 'Upvoted' : 'Downvoted'}</span>
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {new Date(vote.created_at).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}