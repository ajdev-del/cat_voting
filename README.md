## ✨ Features
### Core Functionality
- **Random Cat Gallery**: Browse through adorable cat images fetched from TheCatAPI
- **Voting System**: Upvote or downvote cats with instant feedback
- **Persistent Identity**: Your votes are tracked using a unique user ID stored in localStorage
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices

### Features
- **My Votes Tab**: View your complete voting history with filtering options
- **Toast Notifications**: Real-time feedback for all user actions and errors
- **Loading States**: Beautiful loading animations and skeleton screens
- **Error Handling**: Graceful handling of network errors and API failures

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Free API key from [TheCatAPI](https://thecatapi.com/signup)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cat-voting-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your TheCatAPI key:
   ```
   VITE_CAT_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Usage

### Gallery Tab
- Browse random cat images in a responsive grid layout
- Click "👍 Up" or "👎 Down" to vote on each cat
- Buttons become disabled after voting with visual feedback
- Click "New Cats" to fetch a fresh batch of images

### My Votes Tab
- View all cats you've voted on
- Filter by "All", "Upvoted", or "Downvoted" 
- See vote counts and timestamps
- Images are displayed with your vote status

### Dark Mode
- Toggle between light and dark themes using the moon/sun icon
- Theme preference is saved to localStorage
- Smooth transitions between themes

## 🏗️ Architecture

### State Management
- **React Context**: Global state management for images, votes, and UI state
- **Custom Hooks**: `useCatApi` for API interactions with error handling
- **Local Storage**: Persistent user identity and theme preferences

### Component Structure
```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation and theme toggle
│   ├── Gallery.tsx     # Main image grid with voting
│   ├── MyVotes.tsx     # User's voting history
│   ├── ImageCard.tsx   # Individual cat image with voting buttons
│   ├── Toast.tsx       # Notification system
│   └── LoadingSpinner.tsx # Loading states
├── contexts/           # React Context providers
├── hooks/             # Custom React hooks
├── services/          # API service layer
└── types/            # TypeScript type definitions
```

### API Integration
- **TheCatAPI Endpoints**:
  - `GET /images/search` - Fetch random cat images
  - `POST /votes` - Submit votes
  - `GET /votes` - Retrieve user's vote history
- **Error Handling**: Custom error classes with user-friendly messages
- **Loading States**: Visual feedback during API calls