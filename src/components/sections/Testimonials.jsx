import { useEffect, useRef, useState } from 'react'
import { FiStar, FiArrowLeft, FiArrowRight } from 'react-icons/fi'

function Testimonials({ items }) {
  const container = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(true)
  
  const extendedItems = [...items, ...items, ...items] // Triple for smoother infinite scroll

  useEffect(() => {
    const node = container.current
    if (!node || isPaused || !autoScrollEnabled) return
    
    let frame
    const step = () => {
      node.scrollLeft += 0.8
      if (node.scrollLeft + node.clientWidth >= node.scrollWidth - 100) {
        node.scrollLeft = 0
      }
      frame = requestAnimationFrame(step)
    }
    
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isPaused, autoScrollEnabled])

  const scrollTo = (direction) => {
    const node = container.current
    if (!node) return
    
    // Disable auto-scroll temporarily when user interacts
    setAutoScrollEnabled(false)
    
    const cardWidth = 400 // Approximate width including gap
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth
    
    node.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    
    // Re-enable auto-scroll after 3 seconds
    setTimeout(() => {
      setAutoScrollEnabled(true)
    }, 3000)
  }

  const handleMouseEnter = () => {
    setIsPaused(true)
    setAutoScrollEnabled(false)
  }
  
  const handleMouseLeave = () => {
    setIsPaused(false)
    // Delay re-enabling auto-scroll to avoid immediate restart
    setTimeout(() => {
      setAutoScrollEnabled(true)
    }, 1000)
  }

  return (
    <div className="relative">
      {/* Controls */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => scrollTo('left')}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 hover:shadow-xl hover:border-blue-300 hover:scale-110 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Previous testimonial"
        >
          <FiArrowLeft className="text-gray-600 group-hover:text-blue-600 transition-colors" />
        </button>
        <button
          onClick={() => scrollTo('right')}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 hover:shadow-xl hover:border-blue-300 hover:scale-110 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Next testimonial"
        >
          <FiArrowRight className="text-gray-600 group-hover:text-blue-600 transition-colors" />
        </button>
      </div>

      {/* Testimonials container */}
      <div 
        className="overflow-x-auto scrollbar-hide" 
        ref={container}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex gap-6 min-w-max pb-4">
          {extendedItems.map((testimonial, idx) => (
            <div 
              key={`${testimonial.name}-${idx}`} 
              className="group w-96 shrink-0 relative"
            >
              {/* Main card */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden">
                
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full -translate-y-16 translate-x-16 opacity-60"></div>
                
                {/* Quote icon */}
                <div className="relative mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                    <span className="text-white text-2xl font-serif">"</span>
                  </div>
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar 
                      key={i} 
                      className="w-4 h-4 text-yellow-400 fill-current" 
                    />
                  ))}
                </div>
                
                {/* Quote text */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 relative">
                  {testimonial.quote}
                </blockquote>
                
                {/* Author section */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-blue-600 font-medium">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none z-10"></div>
      
      {/* Trust indicators */}
      <div className="flex justify-center items-center gap-8 mt-12 text-center">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">98%</div>
          <div className="text-sm text-gray-600 font-medium">Client Satisfaction</div>
        </div>
        <div className="w-px h-12 bg-gray-300"></div>
        <div className="text-center">
          <div className="text-3xl font-bold text-indigo-600">100+</div>
          <div className="text-sm text-gray-600 font-medium">Happy Clients</div>
        </div>
        <div className="w-px h-12 bg-gray-300"></div>
        <div className="text-center">
          <div className="text-3xl font-bold text-teal-600">200+</div>
          <div className="text-sm text-gray-600 font-medium">Projects Delivered</div>
        </div>
      </div>
    </div>
  )
}

export default Testimonials