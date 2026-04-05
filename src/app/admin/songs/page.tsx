import { prisma } from '@/lib/prisma';
import { uploadSong, deleteSong } from './actions';

export default async function SongsPage() {
  const songs = await prisma.song.findMany({ 
    include: { folder: true },
    orderBy: { createdAt: 'desc' } 
  });
  const folders = await prisma.folder.findMany({ orderBy: { name: 'asc' } });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Songs</h1>
      
      <form action={uploadSong} className="mb-8 p-4 border rounded bg-gray-50 max-w-md">
        <h2 className="text-xl font-semibold mb-2">Upload MP3</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">MP3 File</label>
          <input name="file" type="file" accept="audio/mpeg,.mp3" required className="w-full border p-2 rounded bg-white" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Folder (Optional)</label>
          <select name="folderId" className="w-full border p-2 rounded bg-white">
            <option value="">-- No Folder --</option>
            {folders.map(folder => (
              <option key={folder.id} value={folder.id}>{folder.name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Upload</button>
      </form>

      <div className="space-y-4">
        {songs.map(song => (
          <div key={song.id} className="border p-4 rounded bg-white flex justify-between items-center">
            <div>
              <h3 className="font-bold">{song.title}</h3>
              <p className="text-sm text-gray-600">
                {song.artist && <span>Artist: {song.artist} | </span>}
                {song.album && <span>Album: {song.album} | </span>}
                {song.folder && <span>Folder: {song.folder.name}</span>}
              </p>
              <audio controls src={song.filePath} className="h-8 mt-2" />
            </div>
            <form action={deleteSong}>
              <input type="hidden" name="id" value={song.id} />
              <button type="submit" className="text-red-600 hover:text-red-800 text-sm">Delete</button>
            </form>
          </div>
        ))}
        {songs.length === 0 && <p className="text-gray-500">No songs uploaded yet.</p>}
      </div>
    </div>
  );
}
