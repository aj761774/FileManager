import React from 'react';
import { Upload } from 'lucide-react';

export default function FileUpload({ onUpload }) {
  const handleUpload = async (event) => {
    const uploaded = Array.from(event.target.files);
    
    const fileObjects = await Promise.all(uploaded.map(async (file) => {
      return new Promise((resolve) => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve({
              file,
              url: e.target.result,
            });
          };
          reader.readAsDataURL(file);
        }
        else if (file.size < 1024 * 1024) {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve({
              file,
              url: e.target.result,
            });
          };
          reader.readAsDataURL(file);
        } else {
          resolve({
            file,
            url: URL.createObjectURL(file),
            isLargeFile: true
          });
        }
      });
    }));
    
    onUpload(fileObjects);
  };

  return (
    <div className="mb-6">
      <label className="relative group cursor-pointer">
        <input
          type="file"
          multiple
          onChange={handleUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-200 rounded-xl hover:border-blue-400 hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 transform hover:scale-[1.02]">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:from-blue-200 group-hover:to-indigo-200 transition-all duration-300">
            <Upload className="w-6 h-6 text-blue-600 group-hover:text-blue-700" />
          </div>
          <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-700 mb-1">
            Click to upload files
          </span>
          <span className="text-xs text-gray-500 group-hover:text-blue-600">
            Support for multiple files
          </span>
        </div>
      </label>
    </div>
  );
}
