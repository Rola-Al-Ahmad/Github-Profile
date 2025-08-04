# GitHub Profile Viewer

![GitHub Profile Viewer Thumbnail](./thumbnail.jpg)

A modern React application that allows users to search for GitHub profiles and view detailed information about users and their repositories. Built with React, Vite, and the GitHub API.

This project was developed in response to the [GitHub Profile Challenge](https://devchallenges.io/challenge/github-profile) hosted by [DevChallenges.io](https://devchallenges.io/), serving as a practical exercise to enhance my coding proficiency through the creation of a real-world application.

## 🔗 Live Demo

👉 [View Deployed App](https://rola-al-ahmad.github.io/Github-Profile/)

---

## 🚀 Features

- **GitHub User Search**: Search for GitHub users with real-time results
- **Profile Display**: View comprehensive user profile information including:
  - Profile picture, name, and bio
  - Follower and following counts
  - Location, company, and website
  - Account creation date
- **Repository Information**: Browse user repositories with details like:
  - Repository name and description
  - Programming language
  - Star count
  - Last updated date
  - Repository visibility (public/private)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Search**: Debounced search with instant results
- **Loading States**: Smooth loading indicators and error handling
- **Modern UI**: Clean, intuitive interface with modern design patterns

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **HTTP Client**: Axios 1.11.0
- **UI Components**:
  - Flowbite React 0.12.5
  - RSuite 5.83.2
  - React Spinners 0.17.0
- **Icons**: Remix Icons & Font Awesome
- **Code Quality**: ESLint with React-specific rules
- **Styling**: CSS with modern design system

## 📱 Screenshots

The application is designed to be responsive across all devices:

- **Desktop**: 1350px layout with full feature access
- **Tablet**: 1024px optimized layout
- **Mobile**: 412px mobile-first design

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- GitHub API token (optional, for higher rate limits)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd github-profile-master
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   Create a `.env` file in the root directory:

   ```env
   VITE_GITHUB_API=your_github_token_here
   ```

   Note: The app works without a token, but GitHub API rate limits are lower for unauthenticated requests.

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

## 📁 Project Structure

```
src/
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
├── index.css              # Global styles
├── assets/                # Static assets (images, icons)
├── Header/                # Search and user selection components
│   ├── Header.jsx
│   └── components/
│       ├── Input.jsx      # Search input component
│       ├── UserList.jsx   # User search results
│       └── GithubUser.jsx # Individual user item
├── GithubProfile/         # Profile display components
│   ├── GithubProfile.jsx
│   └── components/
│       ├── HeaderData.jsx     # Profile header information
│       ├── ProfileInfo.jsx    # User profile details
│       ├── RepoSection.jsx    # Repository section container
│       ├── ReposCard.jsx      # Repository cards container
│       ├── RepoData.jsx       # Repository data display
│       ├── RepoDataItem.jsx   # Individual repository item
│       ├── RepoName.jsx       # Repository name component
│       └── RepoDescription.jsx # Repository description
├── hooks/                 # Custom React hooks
│   ├── useGithubProfile.js # GitHub API integration hook
│   └── useEllipsis.js     # Text truncation utility
└── utils/                 # Utility functions
    └── updatedAt.js       # Date formatting utilities
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality
- `npm run deploy` - Build and deploy to GitHub Pages

## 🚀 Deployment

### GitHub Pages (Recommended)

This project is configured for easy deployment to GitHub Pages:

1. **Automatic Deployment**: Push to the `main` branch to trigger automatic deployment via GitHub Actions
2. **Manual Deployment**: Run `npm run deploy` to manually deploy to GitHub Pages

### Manual Build

To build the project for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Environment Setup

For GitHub Pages deployment, ensure:
- Your repository is public (or you have GitHub Pro for private repos)
- GitHub Pages is enabled in your repository settings
- The source is set to "GitHub Actions" in the Pages settings

## 🌐 API Integration

The application integrates with the GitHub REST API v3:

- **User Search**: `/search/users` - Find users by username
- **User Profile**: `/users/{username}` - Get detailed user information
- **User Repositories**: `/users/{username}/repos` - Get user's repositories

### Rate Limiting

- **Unauthenticated**: 60 requests per hour
- **Authenticated**: 5000 requests per hour (with GitHub token)

## 🎨 Design System

The application follows a consistent design system with:

- Responsive breakpoints for desktop, tablet, and mobile
- Modern color scheme with CSS custom properties
- Consistent spacing and typography
- Loading states and error handling
- Accessible UI components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- GitHub API for providing the data
- React and Vite communities for excellent tooling
- Flowbite and RSuite for UI components
- Remix Icons and Font Awesome for icons

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

---

**Happy coding! 🚀**
