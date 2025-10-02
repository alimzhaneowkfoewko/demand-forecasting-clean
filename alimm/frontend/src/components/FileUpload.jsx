import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt, FaFile } from 'react-icons/fa';

const FileUpload = ({ onFileUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      onFileUpload(file);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.csv']
    },
    maxFiles: 1
  });

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
          }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center space-y-4">
          <FaCloudUploadAlt className="text-4xl text-blue-500" />
          {isDragActive ? (
            <p className="text-lg text-blue-600">Отпустите файл здесь...</p>
          ) : (
            <>
              <p className="text-lg text-gray-600">
                Перетащите CSV файл сюда или нажмите для выбора
              </p>
              <p className="text-sm text-gray-500">
                Поддерживаются файлы CSV с данными о продажах
              </p>
            </>
          )}
        </div>
      </div>

      {acceptedFiles.length > 0 && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <FaFile className="text-blue-500" />
            <span className="text-gray-700">{acceptedFiles[0].name}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
