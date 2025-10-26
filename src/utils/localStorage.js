const STORAGE_KEYS = {
  FILES: 'fileManager_files',
  SELECTED_FILE: 'fileManager_selectedFile',
  DASHBOARD_STATE: 'fileManager_dashboardState'
};

const createFileData = (file, url) => ({
  id: Date.now() + Math.random().toString(36),
  name: file.name,
  type: file.type,
  size: file.size,
  url: url,
  uploadDate: new Date().toISOString(),
  uploadedBy: 'Current User'
});

export const filesStorage = {
  getAll: () => {
    try {
      const files = localStorage.getItem(STORAGE_KEYS.FILES);
      return files ? JSON.parse(files) : [];
    } catch (error) {
      console.error('Error reading files from localStorage:', error);
      return [];
    }
  },

  save: (files) => {
    try {
      const dataString = JSON.stringify(files);
      const sizeInMB = new Blob([dataString]).size / (1024 * 1024);
      console.log(`Attempting to save ${files.length} files (${sizeInMB.toFixed(2)}MB)`);
      
      localStorage.setItem(STORAGE_KEYS.FILES, dataString);
      console.log('Files successfully saved to localStorage');
    } catch (error) {
      console.error('Error saving files to localStorage:', error);
      console.error('Error details:', error.message);
      
      if (error.name === 'QuotaExceededError') {
        console.warn('LocalStorage quota exceeded. Trying fallback strategies...');
        
        const filesWithoutUrls = files.map(file => ({
          ...file,
          url: null,
          quotaExceeded: true
        }));
        
        try {
          localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(filesWithoutUrls));
          console.log('Files saved without URLs due to quota limits');
          alert('Warning: Some files may not preview properly due to storage limits. Consider downloading them locally.');
        } catch (fallbackError) {
          console.error('Even fallback save failed:', fallbackError);
          alert('Error: Unable to save files due to storage quota limits. Please clear some browser data.');
        }
      }
    }
  },

  add: (fileData) => {
    const files = filesStorage.getAll();
    const newFile = Array.isArray(fileData) ? fileData : [fileData];
    const updatedFiles = [...files, ...newFile];
    filesStorage.save(updatedFiles);
    return updatedFiles;
  },

  remove: (fileId) => {
    const files = filesStorage.getAll();
    const updatedFiles = files.filter(file => file.id !== fileId);
    filesStorage.save(updatedFiles);
    return updatedFiles;
  },

  getById: (fileId) => {
    const files = filesStorage.getAll();
    return files.find(file => file.id === fileId);
  }
};

export const selectedFileStorage = {
  get: () => {
    try {
      const selectedFile = localStorage.getItem(STORAGE_KEYS.SELECTED_FILE);
      return selectedFile ? JSON.parse(selectedFile) : null;
    } catch (error) {
      console.error('Error reading selected file from localStorage:', error);
      return null;
    }
  },

  set: (fileId) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SELECTED_FILE, JSON.stringify(fileId));
    } catch (error) {
      console.error('Error saving selected file to localStorage:', error);
    }
  },

  clear: () => {
    localStorage.removeItem(STORAGE_KEYS.SELECTED_FILE);
  }
};

export const dashboardStorage = {
  get: () => {
    try {
      const state = localStorage.getItem(STORAGE_KEYS.DASHBOARD_STATE);
      return state ? JSON.parse(state) : {
        page: 1,
        search: '',
        sortBy: 'uploadDate',
        sortOrder: 'desc',
        pageSize: 10
      };
    } catch (error) {
      console.error('Error reading dashboard state from localStorage:', error);
      return {
        page: 1,
        search: '',
        sortBy: 'uploadDate',
        sortOrder: 'desc',
        pageSize: 10
      };
    }
  },

  set: (state) => {
    try {
      localStorage.setItem(STORAGE_KEYS.DASHBOARD_STATE, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving dashboard state to localStorage:', error);
    }
  }
};

export const createFileDataFromUpload = (fileObjects) => {
  return Array.from(fileObjects).map(fileObj => {
    const fileData = createFileData(fileObj.file, fileObj.url);
    
    if (fileObj.isLargeFile) {
      console.warn(`Large file "${fileObj.file.name}" will not persist after page refresh`);
      fileData.isLargeFile = true;
      fileData.persistentPreview = false;
    }
    
    return fileData;
  });
};
