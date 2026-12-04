export type Note = {
  id: number
  title: string
  content: string | null
  createdAt: string
  updatedAt: string
}

export type NoteRequest = {
  title: string
  content: string
}

export async function fetchNotes(signal?: AbortSignal): Promise<Note[]> {
  const res = await fetch('/notes', { signal })
  if (!res.ok) {
    throw new Error(`노트 목록을 불러오지 못했습니다 (HTTP ${res.status})`)
  }
  return res.json()
}

export async function fetchNote(id: number, signal?: AbortSignal): Promise<Note> {
  const res = await fetch(`/notes/${id}`, { signal })
  if (res.status === 404) {
    throw new Error('이미 삭제된 노트입니다.')
  }
  if (!res.ok) {
    throw new Error(`노트를 불러오지 못했습니다 (HTTP ${res.status})`)
  }
  return res.json()
}

export async function createNote(request: NoteRequest): Promise<Note> {
  const res = await fetch('/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (!res.ok) {
    throw new Error(`노트를 추가하지 못했습니다 (HTTP ${res.status})`)
  }
  return res.json()
}

export async function updateNote(id: number, request: NoteRequest): Promise<Note> {
  const res = await fetch(`/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })
  if (res.status === 404) {
    throw new Error('이미 삭제된 노트입니다.')
  }
  if (!res.ok) {
    throw new Error(`노트를 수정하지 못했습니다 (HTTP ${res.status})`)
  }
  return res.json()
}

export async function deleteNote(id: number): Promise<void> {
  const res = await fetch(`/notes/${id}`, { method: 'DELETE' })
  // 404: 이미 삭제된 노트이므로 삭제 성공으로 본다
  if (!res.ok && res.status !== 404) {
    throw new Error(`노트를 삭제하지 못했습니다 (HTTP ${res.status})`)
  }
}
