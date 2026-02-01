"use client"

import { useState, useEffect } from "react"

export default function GlitchText({
  text,
  className = "",
  glitchClassName = "text-green-500",
  glitchIntensity = 3,
  glitchFrequency = 2000,
}) {
  const [displayText, setDisplayText] = useState(text)
  const [isGlitching, setIsGlitching] = useState(false)

  const glitchChars = "!<>-_\\/[]{}—=+*^?#________"

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setIsGlitching(true)

      let glitchCount = 0
      const maxGlitches = Math.floor(glitchIntensity * 2)

      const glitchFrames = setInterval(() => {
        if (glitchCount > maxGlitches) {
          clearInterval(glitchFrames)
          setDisplayText(text)
          setIsGlitching(false)
          return
        }

        const glitchedText = text
          .split("")
          .map((char) => {
            if (Math.random() < glitchIntensity / 20) {
              return glitchChars[Math.floor(Math.random() * glitchChars.length)]
            }
            return char
          })
          .join("")

        setDisplayText(glitchedText)
        glitchCount++
      }, 50)

      return () => {
        clearInterval(glitchFrames)
      }
    }, glitchFrequency)

    return () => {
      clearInterval(glitchInterval)
    }
  }, [text, glitchIntensity, glitchFrequency])

  return (
    <span className={`${className} ${isGlitching ? glitchClassName : ""} transition-colors duration-100`}>
      {displayText}
    </span>
  )
}
