import { prisma } from '@/lib/prisma';
import { createFolder, deleteFolder } from './actions';

export default async function FoldersPage() {
  const folders = await prisma.folder.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Folders</h1>
      
      <form action={createFolder} className="mb-8 p-4 border rounded bg-gray-50 max-w-md">
        <h2 className="text-xl font-semibold mb-2">Create Folder</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name</label>
          <input name="name" type="text" required className="w-full border p-2 rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea name="description" className="w-full border p-2 rounded" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {folders.map(folder => (
          <div key={folder.id} className="border p-4 rounded flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{folder.name}</h3>
              <p className="text-gray-600 text-sm">{folder.description}</p>
            </div>
            <form action={deleteFolder}>
              <input type="hidden" name="id" value={folder.id} />
              <button type="submit" className="text-red-600 hover:text-red-800 text-sm">Delete</button>
            </form>
          </div>
        ))}
        {folders.length === 0 && <p className="text-gray-500">No folders created yet.</p>}
      </div>
    </div>
  );
}
