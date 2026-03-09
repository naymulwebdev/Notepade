import { useState, useEffect } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import NoteInput from './components/NoteInput'
import NoteCard from './components/NoteCard'

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tag, setTag] = useState('')
  const [color, setColor] = useState('#fef08a') // default light yellow
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.theme === 'dark' || 
           (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  // Dark mode handling
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark'
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.theme = 'light'
    }
  }, [darkMode])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const saveNote = () => {
    if (!title.trim() || !content.trim()) return

    const noteData = {
      id: editingId || Date.now(),
      title,
      content,
      tag: tag.trim() || undefined,
      color,
      date: new Date().toLocaleString('bn-BD')
    }

    if (editingId) {
      setNotes(notes.map(n => n.id === editingId ? noteData : n))
      setEditingId(null)
    } else {
      setNotes([noteData, ...notes])
    }

    setTitle('')
    setContent('')
    setTag('')
    setColor('#fef08a')
  }

  const startEdit = (note) => {
    setTitle(note.title)
    setContent(note.content)
    setTag(note.tag || '')
    setColor(note.color || '#fef08a')
    setEditingId(note.id)
  }

  const deleteNote = (id) => {
    if (!window.confirm('This Note will be delet?')) return
    setNotes(notes.filter(n => n.id !== id))
  }

  // Filtered notes
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (note.tag && note.tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        
        <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        
        <NoteInput
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
          tag={tag}
          setTag={setTag}
          color={color}
          setColor={setColor}
          isEditing={!!editingId}
          saveNote={saveNote}
        />

        {filteredNotes.length === 0 ? (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            {searchTerm 
              ? "No Note..." 
              : "No Note here। please add to new note!"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map(note => (
              <NoteCard 
                key={note.id} 
                note={note} 
                startEdit={startEdit} 
                deleteNote={deleteNote} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}