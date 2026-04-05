import { prisma } from '@/lib/prisma';
import { createUpdate, deleteUpdate } from './actions';

export default async function UpdatesPage() {
  const updates = await prisma.update.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Updates</h1>
      
      <form action={createUpdate} className="mb-8 p-4 border rounded bg-gray-50 max-w-md">
        <h2 className="text-xl font-semibold mb-2">Post Update</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Title</label>
          <input name="title" type="text" required className="w-full border p-2 rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea name="content" required rows={4} className="w-full border p-2 rounded" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Post</button>
      </form>

      <div className="space-y-4">
        {updates.map(update => (
          <div key={update.id} className="border p-4 rounded bg-white flex justify-between">
            <div>
              <h3 className="font-bold text-lg">{update.title}</h3>
              <p className="whitespace-pre-wrap text-gray-700 mt-2">{update.content}</p>
              <p className="text-xs text-gray-400 mt-2">{update.createdAt.toLocaleString()}</p>
            </div>
            <form action={deleteUpdate}>
              <input type="hidden" name="id" value={update.id} />
              <button type="submit" className="text-red-600 hover:text-red-800 text-sm p-2">Delete</button>
            </form>
          </div>
        ))}
        {updates.length === 0 && <p className="text-gray-500">No updates posted yet.</p>}
      </div>
    </div>
  );
}
