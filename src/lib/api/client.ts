
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

async function apiFetch<T> (
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const isFormData = options.body instanceof FormData

    const res = await fetch(url, {
        ...options,
        headers: isFormData ? options.headers :  {
            ...options.headers,
            'Content-Type': 'application/json'
        },
        cache: 'no-store'
    })

    if (!res.ok) {
        const errorBody = await res.json().catch(() => ({}))
        throw new Error(errorBody?.message || `API Error: ${res.status}`)
    }
    return res.json()
}

export default apiFetch