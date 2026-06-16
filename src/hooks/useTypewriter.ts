import { useEffect, useState } from 'react'

interface UseTypewriterOptions {
  words: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pauseDuration?: number
}

export function useTypewriter({
  words,
  typeSpeed = 80,
  deleteSpeed = 45,
  pauseDuration = 2200,
}: UseTypewriterOptions) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setText(words[0] || '')
      return
    }

    const currentWord = words[wordIndex]

    const timeout = setTimeout(
      () => {
        if (isPaused) {
          setIsPaused(false)
          setIsDeleting(true)
          return
        }

        if (isDeleting) {
          if (text === '') {
            setIsDeleting(false)
            setWordIndex((prev) => (prev + 1) % words.length)
          } else {
            setText(currentWord.slice(0, text.length - 1))
          }
        } else {
          if (text === currentWord) {
            setIsPaused(true)
          } else {
            setText(currentWord.slice(0, text.length + 1))
          }
        }
      },
      isPaused ? pauseDuration : isDeleting ? deleteSpeed : typeSpeed,
    )

    return () => clearTimeout(timeout)
  }, [text, isDeleting, isPaused, wordIndex, words, typeSpeed, deleteSpeed, pauseDuration])

  return text
}
