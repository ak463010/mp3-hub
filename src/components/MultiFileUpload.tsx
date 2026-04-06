'use client'

import { useState, useRef } from 'react';
import { uploadSongs } from '@/app/admin/songs/actions';
import { MusicIcon, DownloadIcon, TrashIcon, CheckIcon, PlayIcon, PlusIcon } from '@/components/Icons';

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
    <div className="relative">
      <div className="glass-card bg-slate-100 dark:bg-white/5 p-8 md:p-12 rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Side: Dropzone */}
          <div className="flex-1">
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                group relative h-80 rounded-[2.5rem] border-2 border-dashed transition-standard cursor-pointer flex flex-col items-center justify-center p-8 text-center
                ${isDragging 
                  ? 'border-secondary bg-secondary/10 scale-[0.98] shadow-inner' 
                  : 'border-slate-200 dark:border-white/10 hover:border-secondary bg-white dark:bg-slate-900 shadow-xl'}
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
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-standard ${isDragging ? 'scale-110 rotate-12 bg-secondary text-white' : 'bg-slate-100 dark:bg-white/5 text-slate-400 group-hover:bg-secondary group-hover:text-white'} shadow-lg`}>
                <DownloadIcon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-heading text-primary dark:text-white">Drop Tracks Here</h3>
              <p className="text-sm text-slate-500 font-medium mt-2">MP3 format identified automatically</p>
              
              <div className="mt-8 flex gap-3">
                <div className="px-4 py-1.5 bg-slate-100 dark:bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 dark:border-white/5">
                  High Fidelity
                </div>
                <div className="px-4 py-1.5 bg-slate-100 dark:bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 dark:border-white/5">
                  Batch Sync
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Settings & Queue */}
          <div className="flex-1 flex flex-col min-w-0">
            <div className="space-y-2 mb-8">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Destination Hub</label>
              <div className="relative group">
                <select 
                  value={folderId}
                  onChange={(e) => setFolderId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-secondary appearance-none transition-standard shadow-sm pr-12"
                >
                  <option value="">General Archives (No Category)</option>
                  {folders.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <PlayIcon className="w-4 h-4 rotate-90" />
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-[180px] flex flex-col">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 px-1 flex justify-between items-end">
                Sync Queue 
                <span className="text-secondary bg-secondary/10 px-2 py-0.5 rounded-md">{files.length} identified</span>
              </h4>
              
              <div className="flex-1 overflow-y-auto max-h-[250px] space-y-3 pr-4 custom-scrollbar">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-white/5 group shadow-sm hover:shadow-md transition-standard">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-secondary group-hover:text-white transition-standard">
                      <MusicIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-xs font-bold text-primary dark:text-white truncate">{file.name}</span>
                      <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Ready for ingest • {(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                      className="p-2 hover:bg-rose-500/10 text-slate-300 hover:text-rose-500 rounded-xl transition-standard"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {files.length === 0 && (
                  <div className="h-full min-h-[150px] flex flex-col items-center justify-center text-slate-400 text-sm border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[2rem] gap-4">
                    <PlusIcon className="w-8 h-8 opacity-20" />
                    <span className="font-medium italic">Identification stage pending...</span>
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handleSubmit}
              disabled={files.length === 0 || uploading}
              className={`
                mt-8 w-full py-5 rounded-2xl font-heading text-xl shadow-2xl transition-standard active:scale-[0.98] flex items-center justify-center gap-3
                ${files.length === 0 || uploading 
                  ? 'bg-slate-200 dark:bg-white/5 text-slate-400 cursor-not-allowed shadow-none' 
                  : 'bg-primary dark:bg-secondary hover:bg-slate-900 dark:hover:bg-indigo-600 text-white shadow-primary/20 dark:shadow-secondary/20'}
              `}
            >
              {uploading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Finalizing Sync...
                </>
              ) : (
                <>
                  <CheckIcon className="w-6 h-6" />
                  Initiate Upload
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {uploading && (
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[4px] z-50 flex items-center justify-center">
          <div className="glass-card bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-2xl flex flex-col items-center gap-6 border border-slate-200 dark:border-white/5">
             <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-[6px] border-secondary/10 rounded-full"></div>
                <div className="absolute inset-0 border-[6px] border-secondary rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <DownloadIcon className="w-8 h-8 text-secondary animate-bounce" />
                </div>
             </div>
             <div className="text-center">
               <h4 className="text-xl font-heading text-primary dark:text-white mb-1">Syndicating Audio</h4>
               <p className="text-sm font-medium text-slate-500">Processing metadata & cover art extraction...</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
