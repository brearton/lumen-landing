export type ApiResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string }

async function postJson<T>(
  path: string,
  body: Record<string, unknown>,
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const data = (await res.json().catch(() => ({}))) as {
      error?: string
      message?: string
      ok?: boolean
      id?: string
    }

    if (!res.ok) {
      return {
        ok: false,
        error: data.error || `Request failed (${res.status})`,
      }
    }

    return { ok: true, data: data as T }
  } catch {
    return {
      ok: false,
      error: 'Network error. Is the server running?',
    }
  }
}

export function joinWaitlist(input: {
  email: string
  name?: string
  source?: string
  plan?: string
}) {
  return postJson<{ ok: boolean; message: string; id: string }>(
    '/api/waitlist',
    input,
  )
}

export function sendContact(input: {
  email: string
  name?: string
  message: string
}) {
  return postJson<{ ok: boolean; message: string; id: string }>(
    '/api/contact',
    input,
  )
}
