import { useState } from 'react'
import {
  deleteNote,
  fetchNote,
  updateNote,
  type Note,
  type NoteRequest,
} from '../api/notes.ts'
import NoteForm from './NoteForm.tsx'

const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

type Props = {
  note: Note
  onUpdated: (note: Note) => void
  onDeleted: (id: number) => void
}

type Mode =
  | { kind: 'view' }
  | { kind: 'loading' }
  | { kind: 'edit'; initial: NoteRequest }

function NoteItem({ note, onUpdated, onDeleted }: Props) {
  const [mode, setMode] = useState<Mode>({ kind: 'view' })
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 선택 시 GET /notes/{id}로 최신 내용을 받아 수정 폼을 연다
  async function handleSelect() {
    if (mode.kind !== 'view' || deleting) return
    setMode({ kind: 'loading' })
    setError(null)
    try {
      const latest = await fetchNote(note.id)
      onUpdated(latest)
      setMode({
        kind: 'edit',
        initial: { title: latest.title, content: latest.content ?? '' },
      })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
      setMode({ kind: 'view' })
    }
  }

  async function handleUpdate(request: NoteRequest) {
    const updated = await updateNote(note.id, request)
    onUpdated(updated)
    setMode({ kind: 'view' })
  }

  async function handleDelete() {
    if (!window.confirm(`"${note.title}" 노트를 삭제할까요?`)) return

    setDeleting(true)
    setError(null)
    try {
      await deleteNote(note.id)
      onDeleted(note.id)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
      setDeleting(false)
    }
  }

  if (mode.kind === 'edit') {
    return (
      <li className="note-item editing">
        <NoteForm
          initial={mode.initial}
          submitLabel="저장"
          submittingLabel="저장하는 중..."
          onSubmit={handleUpdate}
          onCancel={() => setMode({ kind: 'view' })}
        />
      </li>
    )
  }

  const busy = mode.kind === 'loading' || deleting

  return (
    <li className="note-item selectable" onClick={handleSelect}>
      <div className="note-header">
        <h2>{note.title}</h2>
        <div className="note-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="edit-button"
            onClick={handleSelect}
            disabled={busy}
          >
            {mode.kind === 'loading' ? '불러오는 중...' : '수정'}
          </button>
          <button
            type="button"
            className="delete-button"
            onClick={handleDelete}
            disabled={busy}
          >
            {deleting ? '삭제하는 중...' : '삭제'}
          </button>
        </div>
      </div>
      {note.content && <p className="note-content">{note.content}</p>}
      <time dateTime={note.updatedAt}>
        {dateFormat.format(new Date(note.updatedAt))}
      </time>
      {error && <p className="status error">{error}</p>}
    </li>
  )
}

export default NoteItem
