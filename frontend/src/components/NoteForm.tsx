import { useState, type FormEvent } from 'react'
import type { NoteRequest } from '../api/notes.ts'

type Props = {
  initial?: NoteRequest
  submitLabel: string
  submittingLabel: string
  // 성공 시 resolve, 실패 시 throw. 폼이 오류 문구를 보여준다.
  onSubmit: (request: NoteRequest) => Promise<void>
  onCancel?: () => void
  resetOnSuccess?: boolean
}

function NoteForm({
  initial,
  submitLabel,
  submittingLabel,
  onSubmit,
  onCancel,
  resetOnSuccess = false,
}: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('제목을 입력하세요.')
      return
    }

    setSubmitting(true)
    setError(null)
    try {
      await onSubmit({ title: trimmedTitle, content })
      if (resetOnSuccess) {
        setTitle('')
        setContent('')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label>
        제목
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
          required
        />
      </label>
      <label>
        내용
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={submitting}
          rows={4}
        />
      </label>
      {error && <p className="status error">{error}</p>}
      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            취소
          </button>
        )}
        <button type="submit" disabled={submitting}>
          {submitting ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default NoteForm
