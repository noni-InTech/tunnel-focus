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
    localStorage.setItem('tf_parkingLot', JSON.stringify(parkingLot))
  }, [parkingLot])

  function triggerFlash(msg) {
    setFlashMsg(msg)
    setTimeout(() => setFlashMsg(''), 1500)
  }

  function addToParkingLot(rawText) {
    const clean = rawText.trim()
    if (!clean) return
    const newItem = {
      id: Date.now(),
      text: clean,
      isLink: /^https?:\/\//i.test(clean),
    }
    setParkingLot((items) => [...items, newItem])
    triggerFlash(newItem.isLink ? 'Link parked!' : 'Thought parked!')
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
    addToParkingLot(distractionInput)
    setDistractionInput('')
  }

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText()
      if (text.trim()) {
        addToParkingLot(text)
      } else {
        triggerFlash('Clipboard empty')
      }
    } catch {
      triggerFlash('Clipboard permission blocked')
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
          placeholder="Dump thought or URL & press Enter..."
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
              {parkingLot.map((item) => (
                <li key={item.id}>
                  {item.isLink ? (
                    <a href={item.text} target="_blank" rel="noreferrer">
                      [LINK] {item.text}
                    </a>
                  ) : (
                    <span>[THOUGHT] {item.text}</span>
                  )}
                  <button type="button" onClick={() => clearParkingItem(item.id)}>
                    Done
                  </button>
                </li>
              ))}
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