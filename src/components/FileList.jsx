import React from 'react';
import { File, FileImage, FileText, FileType, Video, Music } from 'lucide-react';

const getFileIcon = (fileType) => {
  if (fileType.startsWith('image/')) {
    return <FileImage className="w-4 h-4 text-green-500" />;
  } else if (fileType === 'application/pdf') {
    return <FileType className="w-4 h-4 text-red-500" />;
  } else if (fileType.startsWith('text/')) {
    return <FileText className="w-4 h-4 text-blue-500" />;
  } else if (fileType.startsWith('video/')) {
    return <Video className="w-4 h-4 text-purple-500" />;
  } else if (fileType.startsWith('audio/')) {
    return <Music className="w-4 h-4 text-yellow-500" />;
  } else {
    return <File className="w-4 h-4 text-gray-500" />;
  }
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default function FileList({ files, selectedFile, onFileSelect }) {
  return (
    <div className="h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Files</h2>
      
      {files.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <File className="w-12 h-12 mb-3 text-gray-300" />
          <p className="text-sm">No files uploaded</p>
        </div>
      ) : (
        <div className="space-y-2">
          {files.map((fileObj, idx) => (
            <div
              key={idx}
              onClick={() => onFileSelect(fileObj)}
              className={`group cursor-pointer p-4 rounded-xl border transition-all duration-300 transform hover:scale-[1.02] ${
                selectedFile?.name === fileObj.name
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 shadow-md ring-2 ring-blue-100'
                  : 'bg-white/70 border-gray-200 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50 hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                {getFileIcon(fileObj.type)}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-gray-900 truncate">
                    {fileObj.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatFileSize(fileObj.size)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
