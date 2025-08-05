import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { HeartIcon } from '@heroicons/react/24/solid';
import { useApp } from '../contexts/AppContext';

export function Header() {
  const { state, dispatch } = useApp();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <HeartIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                CatVote
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Vote for your favorite cats
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <nav className="flex space-x-1">
              <button
                onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: 'gallery' })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  state.activeTab === 'gallery'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: 'my-votes' })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  state.activeTab === 'my-votes'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                }`}
              >
                My Votes ({state.votes.length})
              </button>
            </nav>

            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {state.darkMode ? (
                <SunIcon className="w-5 h-5" />
              ) : (
                <MoonIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}