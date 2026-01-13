'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect, useState } from 'react'

const PAGE_HEIGHT = 1123 // A4 height in px

export default function Editor() {
  const [mounted, setMounted] = useState(false)
  const [pages, setPages] = useState(1)

  useEffect(() => {
    setMounted(true)
  }, [])

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Start typing your document...</p>',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const contentHeight = editor.view.dom.scrollHeight
      const requiredPages = Math.max(
        1,
        Math.ceil(contentHeight / PAGE_HEIGHT)
      )

      if (requiredPages !== pages) {
        setPages(requiredPages)
      }
    },
  })

  if (!mounted || !editor) return null

  return (
    <div className="editor-wrapper">
      {Array.from({ length: pages }).map((_, index) => (
        <div key={index} className="editor-page">
          {index === 0 && <EditorContent editor={editor} />}
        </div>
      ))}
    </div>
  )
}