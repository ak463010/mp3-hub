'use client'

import { useState, useRef } from 'react';
import { uploadSongs } from '@/app/admin/songs/actions';
import { MusicIcon, DownloadIcon } from '@/components/Icons';

export default function MultiFileUpload({ folders }: { folders: { id: number, name: string }[] }) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [folderId, setFolderId] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(file => file.type.includes('audio') || file.name.endsWith('.mp3'));
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('folderId', folderId);

    try {
      await uploadSongs(formData);
      setFiles([]);
      setFolderId('');
    } catch (err) {
      console.error('Upload failed', err);
      alert('Upload failed. Please check the console for details.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden relative">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side: Dropzone */}
        <div className="flex-1">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative h-64 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-6 text-center
              ${isDragging 
                ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 scale-[0.99]' 
                : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 bg-slate-50/50 dark:bg-slate-800/30'}
            `}
          >
            <input 
              type="file" 
              multiple 
              accept="audio/mpeg,.mp3" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileSelect}
            />
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform duration-500 ${isDragging ? 'scale-110' : ''} bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600`}>
              <DownloadIcon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Drag & Drop MP3s</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">or click to browse from your device</p>
            <div className="mt-4 flex gap-2">
              <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-400">MP3 Only</span>
              <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-400">Multiple Files</span>
            </div>
          </div>
        </div>

        {/* Right Side: Settings & Queue */}
        <div className="flex-1 flex flex-col">
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 px-1">Target Category</label>
            <select 
              value={folderId}
              onChange={(e) => setFolderId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
            >
              <option value="">-- No Category (General) --</option>
              {folders.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-h-[150px] flex flex-col">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 px-1 flex justify-between">
              Upload Queue 
              <span>{files.length} {files.length === 1 ? 'File' : 'Files'}</span>
            </h4>
            
            <div className="flex-1 overflow-y-auto max-h-[200px] space-y-2 pr-2 custom-scrollbar">
              {files.map((file, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700/50 group">
                  <div className="w-8 h-8 rounded-md bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 shrink-0">
                    <MusicIcon className="w-4 h-4" />
                  </div>
                  <span className="flex-1 text-xs font-medium text-slate-700 dark:text-slate-200 truncate">{file.name}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                    className="p-1.5 hover:bg-rose-100 hover:text-rose-600 rounded-md text-slate-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
              {files.length === 0 && (
                <div className="h-full flex items-center justify-center text-slate-400 italic text-sm border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                  Queue is empty
                </div>
              )}
            </div>
          </div>

          <button 
            onClick={handleSubmit}
            disabled={files.length === 0 || uploading}
            className={`
              mt-6 w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2
              ${files.length === 0 || uploading 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20'}
            `}
          >
            {uploading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Processing Uploads...
              </>
            ) : (
              <>
                <DownloadIcon className="w-5 h-5" />
                Upload {files.length} {files.length === 1 ? 'Track' : 'Tracks'}
              </>
            )}
          </button>
        </div>
      </div>

      {uploading && (
        <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4">
             <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/30 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
             </div>
             <p className="font-bold text-indigo-600 dark:text-indigo-400">Uploading to server...</p>
          </div>
        </div>
      )}
    </div>
  );
}
