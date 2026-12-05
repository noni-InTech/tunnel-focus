import { useState, useEffect } from 'react'

function App() {
  const [activeTask, setActiveTask] = useState(() => {
    return localStorage.getItem('tf_activeTask') || ''
  })
  const [parkingLot, setParkingLot] = useState(() => {
    const saved = localStorage.getItem('tf_parkingLot')
    return saved ? JSON.parse(saved) : []
  })
  const [taskInput, setTaskInput] = useState('')
  const [distractionInput, setDistractionInput] = useState('')
  const [isReviewing, setIsReviewing] = useState(false)
  const [flashMsg, setFlashMsg] = useState('')

  useEffect(() => {
    localStorage.setItem('tf_activeTask', activeTask)
  }, [activeTask])

  useEffect(() => {
    try {
      localStorage.setItem('tf_parkingLot', JSON.stringify(parkingLot))
    } catch {
      triggerFlash('Storage full! Clear old images.')
    }
  }, [parkingLot])

  // Global Ctrl+V listener so you can paste screenshots without clicking a box
  useEffect(() => {
    const handleGlobalPaste = (e) => {
      if (document.activeElement.tagName === 'INPUT') return
      const items = e.clipboardData?.items
      if (!items) return

      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const blob = item.getAsFile()
          if (blob) compressAndParkImage(blob)
          return
        }
      }
    }
    window.addEventListener('paste', handleGlobalPaste)
    return () => window.removeEventListener('paste', handleGlobalPaste)
  }, [])

  function triggerFlash(msg) {
    setFlashMsg(msg)
    setTimeout(() => setFlashMsg(''), 1500)
  }

  function addTextToParkingLot(rawText) {
    const clean = rawText.trim()
    if (!clean) return
    const isLink = /^https?:\/\//i.test(clean)
    const newItem = {
      id: Date.now(),
      type: isLink ? 'link' : 'thought',
      content: clean,
    }
    setParkingLot((items) => [...items, newItem])
    triggerFlash(isLink ? 'Link parked!' : 'Thought parked!')
  }

  // Compresses pasted image to a lightweight JPEG Data URL so localStorage stays happy
  function compressAndParkImage(blob) {
    const img = new Image()
    const url = URL.createObjectURL(blob)

    img.onload = () => {
      const MAX_WIDTH = 800
      const scale = Math.min(1, MAX_WIDTH / img.width)
      const canvas = document.createElement('canvas')
      canvas.width = img.width * scale
      canvas.height = img.height * scale

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)

      const dataUrl = canvas.toDataURL('image/jpeg', 0.7)
      setParkingLot((items) => [
        ...items,
        { id: Date.now(), type: 'image', content: dataUrl },
      ])
      triggerFlash('Image parked!')
    }
    img.src = url
  }

  function startTask(event) {
    event.preventDefault()
    const task = taskInput.trim()
    if (!activeTask && task) {
      setActiveTask(task)
      setTaskInput('')
    }
  }

  function parkDistraction(event) {
    event.preventDefault()
    addTextToParkingLot(distractionInput)
    setDistractionInput('')
  }

  // Upgraded 1-Tap Paste: checks for Images first, then falls back to Text/Links
  async function pasteFromClipboard() {
    try {
      const clipboardItems = await navigator.clipboard.read()
      for (const item of clipboardItems) {
        const imageType = item.types.find((t) => t.startsWith('image/'))
        if (imageType) {
          const blob = await item.getType(imageType)
          compressAndParkImage(blob)
          return
        }
        if (item.types.includes('text/plain')) {
          const blob = await item.getType('text/plain')
          const text = await blob.text()
          if (text.trim()) {
            addTextToParkingLot(text)
            return
          }
        }
      }
      triggerFlash('Clipboard empty')
    } catch {
      // Fallback for browsers that restrict navigator.clipboard.read()
      try {
        const text = await navigator.clipboard.readText()
        if (text.trim()) addTextToParkingLot(text)
        else triggerFlash('Clipboard empty')
      } catch {
        triggerFlash('Clipboard permission blocked')
      }
    }
  }

  function toggleShieldMode() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
  }

  function clearParkingItem(id) {
    setParkingLot((items) => items.filter((item) => item.id !== id))
  }

  return (
    <main>
      <header>
        <button type="button" onClick={toggleShieldMode}>
          Toggle Shield Mode
        </button>
      </header>

      {!activeTask ? (
        <form onSubmit={startTask}>
          <label htmlFor="active-task">What are you focusing on?</label>
          <input
            id="active-task"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Set your single active task..."
          />
          <button type="submit">Lock In</button>
        </form>
      ) : (
        <section>
          <h1>{activeTask}</h1>
          <button type="button" onClick={() => setActiveTask('')}>
            Complete Task
          </button>
        </section>
      )}

      <form onSubmit={parkDistraction}>
        <label htmlFor="distraction">Park a distraction</label>
        <input
          id="distraction"
          value={distractionInput}
          onChange={(e) => setDistractionInput(e.target.value)}
          placeholder="Dump thought, URL, or Ctrl+V image..."
        />
        <button type="button" onClick={pasteFromClipboard}>
          1-Tap Paste
        </button>
      </form>

      {flashMsg && <p role="status">{flashMsg}</p>}

      <button
        type="button"
        onClick={() => setIsReviewing((reviewing) => !reviewing)}
      >
        {isReviewing ? 'Return to Session' : 'End Session / Review Parking Lot'}
      </button>

      {isReviewing && (
        <section aria-live="polite">
          <h2>Parking Lot ({parkingLot.length})</h2>
          {parkingLot.length ? (
            <ul>
              {parkingLot.map((item) => {
                // Backward-compatible with your existing saved items
                const itemType = item.type || (item.isLink ? 'link' : 'thought')
                const itemContent = item.content || item.text

                return (
                  <li key={item.id}>
                    {itemType === 'link' && (
                      <a href={itemContent} target="_blank" rel="noreferrer">
                        [LINK] {itemContent}
                      </a>
                    )}
                    {itemType === 'thought' && (
                      <span>[THOUGHT] {itemContent}</span>
                    )}
                    {itemType === 'image' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>[IMAGE]</span>
                        <img
                          src={itemContent}
                          alt="Parked visual"
                          style={{ maxWidth: '100%', maxHeight: '180px', borderRadius: '6px', objectFit: 'contain' }}
                        />
                      </div>
                    )}
                    <button type="button" onClick={() => clearParkingItem(item.id)}>
                      Done
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p>No distractions caught this session.</p>
          )}
        </section>
      )}
    </main>
  )
}

export default App