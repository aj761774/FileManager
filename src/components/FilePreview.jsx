import React, { useState, useEffect } from 'react';
import { Eye, Download, FileX, Trash2 } from 'lucide-react';

export default function FilePreview({ selectedFile, onDelete }) {
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedFile?.type.startsWith('text/')) {
      setLoading(true);
      setLoading(false);
      setTextContent('Text preview not available for stored files');
    }
  }, [selectedFile]);

  const handleDownload = () => {
    if (!selectedFile) return;
    const link = document.createElement('a');
    link.href = selectedFile.url;
    link.download = selectedFile.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = () => {
    if (!selectedFile || !onDelete) return;
    
    if (window.confirm(`Are you sure you want to delete "${selectedFile.name}"? This action cannot be undone.`)) {
      onDelete(selectedFile.id);
    }
  };

  if (!selectedFile) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <Eye className="w-16 h-16 mb-4 text-gray-300" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">No File Selected</h3>
        <p className="text-sm text-center">
          Select a file from the left panel to view its preview
        </p>
      </div>
    );
  }

  const { name, type, size, url } = selectedFile;

  const renderPreview = () => {
    if (type.startsWith('image/')) {
      if (!url || url === 'null' || selectedFile.quotaExceeded) {
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <FileX className="w-16 h-16 mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">Image Preview Unavailable</h3>
            <p className="text-sm text-center mb-4">
              {selectedFile.quotaExceeded 
                ? "Image data not saved due to storage limits" 
                : "Image URL is no longer valid"}
            </p>
            <p className="text-xs text-gray-400 text-center">
              Try re-uploading the image for preview functionality
            </p>
          </div>
        );
      }

      return (
        <div className="flex items-center justify-center">
          <img
            src={url}
            alt={name}
            className="max-w-full max-h-[calc(100vh-200px)] object-contain rounded-lg shadow-lg"
            onError={(e) => {
              console.error('Image failed to load:', url);
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div 
            className="hidden flex-col items-center justify-center h-full text-gray-500"
            style={{ display: 'none' }}
          >
            <FileX className="w-16 h-16 mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">Failed to Load Image</h3>
            <p className="text-sm text-center">The image URL is no longer valid</p>
          </div>
        </div>
      );
    }

    if (type === 'application/pdf') {
      return (
        <iframe
          src={url}
          title={name}
          className="w-full h-[calc(100vh-200px)] border rounded-lg shadow"
        />
      );
    }

    if (type.startsWith('text/')) {
      return (
        <div className="bg-gray-50 border rounded-lg p-4 h-[calc(100vh-200px)] overflow-auto">
          <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800">
            {loading ? 'Loading...' : textContent}
          </pre>
        </div>
      );
    }

    if (type.startsWith('video/')) {
      return (
        <video
          controls
          className="max-w-full max-h-[calc(100vh-200px)] rounded-lg shadow-lg"
        >
          <source src={url} type={type} />
          Your browser does not support the video tag.
        </video>
      );
    }

    if (type.startsWith('audio/')) {
      return (
        <div className="flex flex-col items-center justify-center p-8">
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-8 rounded-full mb-4">
            <FileX className="w-12 h-12 text-purple-600" />
          </div>
          <audio controls className="w-full max-w-md">
            <source src={url} type={type} />
            Your browser does not support the audio element.
          </audio>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <FileX className="w-16 h-16 mb-4 text-gray-300" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">Preview Not Available</h3>
        <p className="text-sm text-center mb-4">
          This file type cannot be previewed in the browser
        </p>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download File
        </button>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 pb-4 pt-4 pl-4 border-b">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {type || 'Unknown type'} • {(size / 1024).toFixed(1)} KB
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            title="Download file"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Download</span>
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete file"
          >
            <Trash2 className="w-4 h-4" />
            <span className="text-sm">Delete</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden">
        {renderPreview()}
      </div>
    </div>
  );
}
