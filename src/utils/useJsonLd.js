import { useEffect } from 'react'

/**
 * Menjaga agar hanya ada tepat satu tag <script id="schema-jsonld" type="application/ld+json">
 * di dalam <head> setelah React hydrate atau berpindah rute SPA.
 */
export function useJsonLd(schema) {
  const serialized = schema ? JSON.stringify(schema) : null

  useEffect(() => {
    if (typeof document === 'undefined' || !serialized) return

    let tag = document.getElementById('schema-jsonld')
    if (!tag) {
      tag = document.createElement('script')
      tag.id = 'schema-jsonld'
      tag.type = 'application/ld+json'
      document.head.appendChild(tag)
    }
    tag.textContent = serialized

    // Hapus script JSON-LD duplikat lain jika ada di head/body
    const allScripts = document.querySelectorAll('script[type="application/ld+json"]')
    allScripts.forEach((node) => {
      if (node !== tag) {
        node.remove()
      }
    })
  }, [serialized])
}

export default useJsonLd
