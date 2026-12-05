import { useState, useEffect, useRef } from 'react'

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
  const fileInputRef = useRef(null)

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

  function triggerFlash(msg) {
    setFlashMsg(msg)
    setTimeout(() => setFlashMsg(''), 1800)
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

  // Works on Android Gboard when tapping a copied image on the keyboard bar
  function handleInputPaste(e) {
    const files = e.clipboardData?.files
    if (files && files.length > 0 && files[0].type.startsWith('image/')) {
      e.preventDefault()
      compressAndParkImage(files[0])
      return
    }

    const items = e.clipboardData?.items
    if (items) {
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          e.preventDefault()
          const blob = item.getAsFile()
          if (blob) compressAndParkImage(blob)
          return
        }
      }
    }
  }

  function handleFileUpload(e) {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      compressAndParkImage(file)
    }
    e.target.value = '' // Reset so the same file can be selected again if needed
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

  // 1-Tap Paste: Tries image read on Desktop, falls back cleanly to text on Android
  async function pasteFromClipboard() {
    try {
      if (navigator.clipboard?.read) {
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
      }
    } catch {
      // Android Chrome throws here when Gboard holds an image — fall through to readText
    }

    try {
      const text = await navigator.clipboard.readText()
      if (text.trim()) {
        addTextToParkingLot(text)
      } else {
        triggerFlash('Tap input box & tap image on Gboard, or use + Image')
      }
    } catch {
      triggerFlash('Tap input box & paste from Gboard, or use + Image')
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
          onPaste={handleInputPaste}
          placeholder="Dump thought, URL, or paste image..."
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" onClick={pasteFromClipboard} style={{ flex: 1 }}>
            1-Tap Paste
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{ flex: 1 }}
          >
            + Image
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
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