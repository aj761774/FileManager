import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingFallback({ message = "Loading..." }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">{message}</h2>
        <p className="text-sm text-gray-500">Please wait while we load your files...</p>
      </div>
    </div>
  );
}
