import { useState, useCallback } from 'react';
import { HandThumbUpIcon, HandThumbDownIcon } from '@heroicons/react/24/outline';
import { HandThumbUpIcon as HandThumbUpSolidIcon, HandThumbDownIcon as HandThumbDownSolidIcon } from '@heroicons/react/24/solid';
import { CatImage } from '../types';
import { useCatApi } from '../hooks/useCatApi';
import clsx from 'clsx';

interface ImageCardProps {
  image: CatImage;
  showVoteButtons?: boolean;
}

export function ImageCard({ image, showVoteButtons = true }: ImageCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { vote } = useCatApi();

  const handleVote = useCallback(async (value: 1 | -1) => {
    if (image.voted) return;
    await vote(image.id, value);
  }, [image.id, image.voted, vote]);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  if (imageError) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="aspect-square bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-400">Failed to load image</p>
        </div>
        {showVoteButtons && (
          <div className="p-4">
            <div className="flex justify-center space-x-2">
              <button disabled className="flex items-center space-x-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-400 rounded-lg cursor-not-allowed">
                <HandThumbUpIcon className="w-4 h-4" />
                <span>Up</span>
              </button>
              <button disabled className="flex items-center space-x-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-400 rounded-lg cursor-not-allowed">
                <HandThumbDownIcon className="w-4 h-4" />
                <span>Down</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-gray-700">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-600" />
        )}
        <img
          src={image.url}
          alt="Cat"
          className={clsx(
            'w-full h-full object-cover transition-opacity duration-300',
            imageLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      </div>
      
      {showVoteButtons && (
        <div className="p-4">
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              <button
                onClick={() => handleVote(1)}
                disabled={!!image.voted}
                className={clsx(
                  'flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium',
                  image.voted === 1
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : image.voted === -1
                    ? 'bg-gray-100 text-gray-400 dark:bg-gray-700 cursor-not-allowed'
                    : 'bg-gray-50 text-gray-700 hover:bg-green-50 hover:text-green-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-green-900 dark:hover:text-green-300'
                )}
              >
                {image.voted === 1 ? (
                  <HandThumbUpSolidIcon className="w-4 h-4" />
                ) : (
                  <HandThumbUpIcon className="w-4 h-4" />
                )}
                <span>Up</span>
              </button>
              
              <button
                onClick={() => handleVote(-1)}
                disabled={!!image.voted}
                className={clsx(
                  'flex items-center space-x-1 px-4 py-2 rounded-lg transition-all duration-200 font-medium',
                  image.voted === -1
                    ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    : image.voted === 1
                    ? 'bg-gray-100 text-gray-400 dark:bg-gray-700 cursor-not-allowed'
                    : 'bg-gray-50 text-gray-700 hover:bg-red-50 hover:text-red-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-red-900 dark:hover:text-red-300'
                )}
              >
                {image.voted === -1 ? (
                  <HandThumbDownSolidIcon className="w-4 h-4" />
                ) : (
                  <HandThumbDownIcon className="w-4 h-4" />
                )}
                <span>Down</span>
              </button>
            </div>
            
            {image.score && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Score: #{image.score}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}