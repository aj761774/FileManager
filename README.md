# FileManager 📁

A modern, responsive file management application built with React and Vite. Features a beautiful glassmorphism UI with comprehensive file upload, preview, and management capabilities.

## ✨ Features

### 🗂️ File Management
- **Drag & Drop Upload**: Intuitive file uploading with visual feedback
- **Multi-file Support**: Upload multiple files simultaneously
- **File Preview**: Support for images, PDFs, text files, audio, and video
- **Download Files**: Download any uploaded file with one click
- **Delete Files**: Remove files with confirmation dialogs

### 📊 Dashboard
- **Sortable Table**: Sort files by name, upload date, or size
- **Search Functionality**: Quick file search with real-time filtering
- **Pagination**: Navigate through large file collections
- **File Metadata**: View file type, size, upload date, and uploader

### 🎯 Detail View
- **Two-Panel Layout**: File list sidebar with preview panel
- **Keyboard Navigation**: Use arrow keys to navigate between files
- **Previous/Next Controls**: Navigate files sequentially
- **Mobile Responsive**: Optimized mobile navigation

### 💾 Data Persistence
- **LocalStorage Integration**: Files persist across browser sessions
- **Smart Storage**: Optimized storage with fallback strategies
- **State Management**: Dashboard preferences and selected files persist
- **Error Handling**: Graceful handling of storage quota limits

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM
- **Styling**: Tailwind CSS with custom glassmorphism design
- **Icons**: Lucide React for beautiful, consistent icons
- **Build Tool**: Vite for fast development and building
- **Code Quality**: ESLint with React-specific rules

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aj761774/FileManager.git
   cd FileManager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/
│   ├── ErrorBoundary.jsx     # Error boundary component
│   ├── FileList.jsx          # File list with icons
│   ├── FilePreview.jsx       # File preview with delete/download
│   ├── FileUpload.jsx        # Drag & drop upload component
│   └── LoadingFallback.jsx   # Loading state component
├── pages/
│   ├── Dashboard.jsx         # Main dashboard with table view
│   └── DetailView.jsx        # Detail view with preview
├── utils/
│   └── localStorage.js       # LocalStorage utilities
├── App.jsx                   # Main app with routing
├── index.css                 # Global styles
└── main.jsx                  # App entry point
```

## 🎨 UI/UX Features

- **Glassmorphism Design**: Modern, translucent interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Hover Effects**: Interactive elements with smooth transitions
- **Loading States**: Beautiful loading indicators
- **Error Boundaries**: Graceful error handling with user-friendly messages
- **Confirmation Dialogs**: Prevent accidental file deletions

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [Lucide React](https://lucide.dev/) - Icon library
- [React Router](https://reactrouter.com/) - Routing solution

---

**Made with ❤️ by [aj761774](https://github.com/aj761774)**
