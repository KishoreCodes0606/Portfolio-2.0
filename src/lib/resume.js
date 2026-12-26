// A host that rewrites unknown paths to index.html answers 200 for a missing file, so check the type too.
export async function loadResume(url, fetchImpl = fetch) {
  try {
    const response = await fetchImpl(url)
    const isPdf = response.ok && response.headers.get('Content-Type')?.includes('pdf')
    return isPdf ? { missing: false, blob: await response.blob() } : { missing: true, blob: null }
  } catch {
    return { missing: false, blob: null }
  }
}
