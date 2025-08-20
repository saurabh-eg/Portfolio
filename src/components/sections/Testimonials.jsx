import { useEffect, useRef } from 'react'

function Testimonials({ items }) {
  const container = useRef(null)

  useEffect(() => {
    const node = container.current
    if (!node) return
    let frame
    const step = () => {
      node.scrollLeft += 0.5
      if (node.scrollLeft + node.clientWidth >= node.scrollWidth) {
        node.scrollLeft = 0
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="overflow-x-auto" ref={container}>
      <div className="flex gap-4 min-w-max">
        {items.concat(items).map((t, idx) => (
          <div key={idx} className="w-80 shrink-0 rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm text-gray-700">“{t.quote}”</p>
            <p className="mt-4 text-xs text-gray-500">— {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials

