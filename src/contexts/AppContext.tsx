import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CatImage, Vote, Toast } from '../types';

interface AppState {
  images: CatImage[];
  votes: Vote[];
  subId: string;
  loading: boolean;
  darkMode: boolean;
  toasts: Toast[];
  activeTab: 'gallery' | 'my-votes';
}

type AppAction =
  | { type: 'SET_IMAGES'; payload: CatImage[] }
  | { type: 'SET_VOTES'; payload: Vote[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_ACTIVE_TAB'; payload: 'gallery' | 'my-votes' }
  | { type: 'UPDATE_IMAGE_VOTE'; payload: { id: string; vote: 1 | -1; score?: number } }
  | { type: 'ADD_TOAST'; payload: Toast }
  | { type: 'REMOVE_TOAST'; payload: string };

const initialState: AppState = {
  images: [],
  votes: [],
  subId: '',
  loading: false,
  darkMode: false,
  toasts: [],
  activeTab: 'gallery',
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_IMAGES':
      return { ...state, images: action.payload };
    case 'SET_VOTES':
      return { ...state, votes: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };
    case 'UPDATE_IMAGE_VOTE':
      return {
        ...state,
        images: state.images.map(img =>
          img.id === action.payload.id
            ? { ...img, voted: action.payload.vote, score: action.payload.score }
            : img
        ),
      };
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };
    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(toast => toast.id !== action.payload),
      };
    default:
      return state;
  }
}

function generateSubId(): string {
  return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Initialize subId
    let subId = localStorage.getItem('cat_voting_sub_id');
    if (!subId) {
      subId = generateSubId();
      localStorage.setItem('cat_voting_sub_id', subId);
    }
    dispatch({ type: 'SET_IMAGES', payload: [] });
    
    // Initialize dark mode
    const savedDarkMode = localStorage.getItem('cat_voting_dark_mode') === 'true';
    if (savedDarkMode !== state.darkMode) {
      dispatch({ type: 'TOGGLE_DARK_MODE' });
    }
    
    // Update state with subId
    const newState = { ...initialState, subId, darkMode: savedDarkMode };
    Object.keys(newState).forEach(key => {
      if (key === 'subId') {
        // We'll handle subId separately
        return;
      }
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('cat_voting_dark_mode', state.darkMode.toString());
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state: { ...state, subId: localStorage.getItem('cat_voting_sub_id') || generateSubId() }, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}