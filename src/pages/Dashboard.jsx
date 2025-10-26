import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, Eye, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import { filesStorage, dashboardStorage, createFileDataFromUpload } from '../utils/localStorage';
import FileUpload from '../components/FileUpload';

export default function Dashboard() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [dashboardState, setDashboardState] = useState(dashboardStorage.get());
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    setFiles(filesStorage.getAll());
  }, []);

  useEffect(() => {
    dashboardStorage.set(dashboardState);
  }, [dashboardState]);

  const handleUpload = (newFiles) => {
    console.log('Received files for upload:', newFiles);
    const fileData = createFileDataFromUpload(newFiles);
    console.log('Created file data:', fileData);
    const updatedFiles = filesStorage.add(fileData);
    console.log('Updated files after storage:', updatedFiles);
    setFiles(updatedFiles);
    setIsUploadModalOpen(false);
  };

  const handleDelete = (fileId) => {
    const fileToDelete = files.find(f => f.id === fileId);
    if (fileToDelete && window.confirm(`Are you sure you want to delete "${fileToDelete.name}"? This action cannot be undone.`)) {
      const updatedFiles = filesStorage.remove(fileId);
      setFiles(updatedFiles);
    }
  };

  const handleSearch = (searchTerm) => {
    setDashboardState(prev => ({
      ...prev,
      search: searchTerm,
      page: 1
    }));
  };

  const handleSort = (column) => {
    setDashboardState(prev => ({
      ...prev,
      sortBy: column,
      sortOrder: prev.sortBy === column && prev.sortOrder === 'asc' ? 'desc' : 'asc',
      page: 1
    }));
  };

  const handlePageChange = (newPage) => {
    setDashboardState(prev => ({
      ...prev,
      page: newPage
    }));
  };

  const filteredAndSortedFiles = useMemo(() => {
    let result = [...files];

    if (dashboardState.search) {
      result = result.filter(file =>
        file.name.toLowerCase().includes(dashboardState.search.toLowerCase())
      );
    }

    result.sort((a, b) => {
      let aValue, bValue;

      switch (dashboardState.sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'uploadDate':
          aValue = new Date(a.uploadDate);
          bValue = new Date(b.uploadDate);
          break;
        case 'size':
          aValue = a.size;
          bValue = b.size;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return dashboardState.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return dashboardState.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [files, dashboardState.search, dashboardState.sortBy, dashboardState.sortOrder]);

  const totalFiles = filteredAndSortedFiles.length;
  const totalPages = Math.ceil(totalFiles / dashboardState.pageSize);
  const startIndex = (dashboardState.page - 1) * dashboardState.pageSize;
  const endIndex = startIndex + dashboardState.pageSize;
  const paginatedFiles = filteredAndSortedFiles.slice(startIndex, endIndex);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleFileView = (fileId) => {
    navigate(`/detail/${fileId}`);
  };

  const SortIcon = ({ column }) => {
    if (dashboardState.sortBy !== column) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }
    return dashboardState.sortOrder === 'asc' 
      ? <ArrowUp className="w-4 h-4 text-blue-600" />
      : <ArrowDown className="w-4 h-4 text-blue-600" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            File Manager Dashboard
          </h1>
          <p className="text-gray-600">Manage and organize your uploaded files</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search files..."
                value={dashboardState.search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105"
            >
              <Upload className="w-4 h-4" />
              Upload Files
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/80">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    S.No
                  </th>
                  <th 
                    className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100/50"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center gap-1">
                      File Name
                      <SortIcon column="name" />
                    </div>
                  </th>
                  <th 
                    className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100/50"
                    onClick={() => handleSort('uploadDate')}
                  >
                    <div className="flex items-center gap-1">
                      Uploaded Date
                      <SortIcon column="uploadDate" />
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Uploaded By
                  </th>
                  <th 
                    className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100/50"
                    onClick={() => handleSort('size')}
                  >
                    <div className="flex items-center gap-1">
                      Size
                      <SortIcon column="size" />
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedFiles.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center">
                        <Upload className="w-12 h-12 text-gray-300 mb-3" />
                        <p>No files uploaded yet</p>
                        <p className="text-sm">Click "Upload Files" to get started</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedFiles.map((file, index) => (
                    <tr key={file.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {startIndex + index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleFileView(file.id)}
                          className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                        >
                          {file.name}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(file.uploadDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {file.uploadedBy}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatFileSize(file.size)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleFileView(file.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </button>
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                            title="Delete file"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="bg-gray-50/80 px-6 py-4 flex items-center justify-between border-t">
              <div className="text-sm text-gray-700">
                Showing {startIndex + 1} to {Math.min(endIndex, totalFiles)} of {totalFiles} files
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(dashboardState.page - 1)}
                  disabled={dashboardState.page <= 1}
                  className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
                    className={`px-3 py-1 text-sm rounded ${
                      dashboardState.page === i + 1
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                
                <button
                  onClick={() => handlePageChange(dashboardState.page + 1)}
                  disabled={dashboardState.page >= totalPages}
                  className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Upload Files</h3>
            <FileUpload onUpload={handleUpload} />
            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="mt-4 w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
