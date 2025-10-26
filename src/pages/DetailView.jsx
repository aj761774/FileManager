import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { filesStorage, selectedFileStorage } from '../utils/localStorage';
import FileList from '../components/FileList';
import FilePreview from '../components/FilePreview';

export default function DetailView() {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(-1);

  useEffect(() => {
    const allFiles = filesStorage.getAll();
    console.log('DetailView: Loaded files from storage:', allFiles);
    setFiles(allFiles);

    let targetFileId = fileId;
    
    if (!targetFileId) {
      targetFileId = selectedFileStorage.get();
    }

    if (targetFileId && allFiles.length > 0) {
      const targetFile = allFiles.find(f => f.id === targetFileId);
      if (targetFile) {
        setSelectedFile(targetFile);
        const index = allFiles.findIndex(f => f.id === targetFileId);
        setCurrentIndex(index);
        selectedFileStorage.set(targetFileId);
      } else if (allFiles.length > 0) {
        const firstFile = allFiles[0];
        setSelectedFile(firstFile);
        setCurrentIndex(0);
        selectedFileStorage.set(firstFile.id);
      }
    } else if (allFiles.length > 0) {
      const firstFile = allFiles[0];
      setSelectedFile(firstFile);
      setCurrentIndex(0);
      selectedFileStorage.set(firstFile.id);
    }
  }, [fileId]);

  const handleDelete = useCallback((fileId) => {
    const updatedFiles = filesStorage.remove(fileId);
    setFiles(updatedFiles);
    
    if (selectedFile && selectedFile.id === fileId) {
      if (updatedFiles.length === 0) {
        setSelectedFile(null);
        setCurrentIndex(-1);
        selectedFileStorage.clear();
        navigate('/', { replace: true });
      } else {
        const newIndex = Math.max(0, currentIndex - 1);
        const newSelectedFile = updatedFiles[newIndex];
        setSelectedFile(newSelectedFile);
        setCurrentIndex(newIndex);
        selectedFileStorage.set(newSelectedFile.id);
        navigate(`/detail/${newSelectedFile.id}`, { replace: true });
      }
    } else {
      const deletedFileIndex = files.findIndex(f => f.id === fileId);
      if (deletedFileIndex < currentIndex) {
        setCurrentIndex(currentIndex - 1);
      }
    }
  }, [selectedFile, currentIndex, files, navigate]);

  const handleFileSelect = (fileObj) => {
    setSelectedFile(fileObj);
    const index = files.findIndex(f => f.id === fileObj.id);
    setCurrentIndex(index);
    selectedFileStorage.set(fileObj.id);
    
    navigate(`/detail/${fileObj.id}`, { replace: true });
  };

  const handleNext = useCallback(() => {
    if (currentIndex < files.length - 1) {
      const nextFile = files[currentIndex + 1];
      setSelectedFile(nextFile);
      setCurrentIndex(currentIndex + 1);
      selectedFileStorage.set(nextFile.id);
      navigate(`/detail/${nextFile.id}`, { replace: true });
    }
  }, [currentIndex, files, navigate]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      const prevFile = files[currentIndex - 1];
      setSelectedFile(prevFile);
      setCurrentIndex(currentIndex - 1);
      selectedFileStorage.set(prevFile.id);
      navigate(`/detail/${prevFile.id}`, { replace: true });
    }
  }, [currentIndex, files, navigate]);

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleNext, handlePrevious]);

  const handleBackToDashboard = () => {
    navigate('/');
  };

  if (files.length === 0) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">No Files Found</h2>
          <p className="text-gray-600 mb-6">There are no files to display. Please upload some files first.</p>
          <button
            onClick={handleBackToDashboard}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="h-full flex flex-col">
        <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-gray-200/50 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={handleBackToDashboard}
                className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </button>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  File Viewer
                </h1>
                <p className="text-sm text-gray-600">
                  {files.length} file{files.length !== 1 ? 's' : ''} available
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {currentIndex + 1} of {files.length}
              </span>
              <button
                onClick={handlePrevious}
                disabled={currentIndex <= 0}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Previous file (←)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= files.length - 1}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Next file (→)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-80 bg-white/80 backdrop-blur-sm shadow-xl border-r border-gray-200/50">
            <div className="h-full flex flex-col">
              <div className="px-6 py-4 border-b border-gray-100/50">
                <h2 className="text-lg font-semibold text-gray-800">Files</h2>
                <p className="text-sm text-gray-600">Click to preview</p>
              </div>
              
              <div className="flex-1 overflow-hidden px-6 py-4">
                <div className="h-full overflow-y-auto">
                  <FileList
                    files={files}
                    selectedFile={selectedFile}
                    onFileSelect={handleFileSelect}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex-1 p-8">
              <div className="h-full bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
                <div className="h-full">
                  <FilePreview selectedFile={selectedFile} onDelete={handleDelete} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden bg-white/80 backdrop-blur-sm border-t border-gray-200/50 px-6 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentIndex <= 0}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            
            <span className="text-sm text-gray-600 font-medium">
              {currentIndex + 1} / {files.length}
            </span>
            
            <button
              onClick={handleNext}
              disabled={currentIndex >= files.length - 1}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
