import { useEffect, useState } from 'react'
import { createNote, fetchNotes, type Note } from './api/notes.ts'
import NoteForm from './components/NoteForm.tsx'
import NoteItem from './components/NoteItem.tsx'
import './App.css'

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchNotes(controller.signal)
      .then(setNotes)
      .catch((e: unknown) => {
        if (controller.signal.aborted) return
        setError(e instanceof Error ? e.message : String(e))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  return (
    <main className="notes">
      <h1>노트 목록</h1>
      <NoteForm
        submitLabel="추가"
        submittingLabel="추가하는 중..."
        resetOnSuccess
        onSubmit={async (request) => {
          const created = await createNote(request)
          setNotes((prev) => [...prev, created])
        }}
      />
      {loading && <p className="status">불러오는 중...</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && !error && notes.length === 0 && (
        <p className="status">노트가 없습니다.</p>
      )}
      {notes.length > 0 && (
        <ul className="note-list">
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onUpdated={(updated) =>
                setNotes((prev) =>
                  prev.map((n) => (n.id === updated.id ? updated : n)),
                )
              }
              onDeleted={(id) =>
                setNotes((prev) => prev.filter((n) => n.id !== id))
              }
            />
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
