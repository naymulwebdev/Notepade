export default function NoteCard({ note, startEdit, deleteNote }) {
  return (
    <div 
      className="rounded-xl shadow-md overflow-hidden transition hover:shadow-2xl"
      style={{ backgroundColor: note.color + 'dd' }} 
    >
      <div className="p-5 dark:bg-opacity-95 dark:bg-gray-900/90 transition-colors">
        
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            {note.title}
          </h3>
          {note.tag && (
            <span className="text-xs px-3 py-1 bg-gray-200 dark:bg-gray-700 
                             rounded-full text-gray-700 dark:text-gray-300">
              {note.tag}
            </span>
          )}
        </div>

        
        <div 
          className="prose dark:prose-invert prose-sm max-w-none mb-4 line-clamp-6"
          dangerouslySetInnerHTML={{ __html: note.content || '<p class="text-gray-500">No contend</p>' }}
        />

        {/* date*/}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
          {note.date}
        </p>

        
        <div className="flex gap-3">
          <button
            onClick={() => startEdit(note)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
          >
            Edit
          </button>
          <button
            onClick={() => deleteNote(note.id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
          >
            Delet
          </button>
        </div>
      </div>
    </div>
  );
}