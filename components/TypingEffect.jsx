"use client";

import { useEffect, useState, useRef } from "react";

export default function TypingEffect({
  text,
  typingSpeed = 50,
  delayStart = 0,
  className = "",
  cursorClassName = "text-green-500",
  showCursor = true,
}) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showTypingCursor, setShowTypingCursor] = useState(true);
  const cursorIntervalRef = useRef(null);

  useEffect(() => {
    // Cursor blinking effect
    cursorIntervalRef.current = setInterval(() => {
      setShowTypingCursor((prev) => !prev);
    }, 500);

    return () => {
      if (cursorIntervalRef.current) {
        clearInterval(cursorIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let timeout;

    // Delay start if specified
    if (delayStart > 0) {
      timeout = setTimeout(() => {
        setIsTyping(true);
      }, delayStart);
    } else {
      setIsTyping(true);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [delayStart]);

  useEffect(() => {
    if (!isTyping) return;

    let currentIndex = 0;
    const textLength = text.length;

    const typingInterval = setInterval(() => {
      if (currentIndex < textLength) {
        setDisplayText(text.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, typingSpeed);

    return () => {
      clearInterval(typingInterval);
    };
  }, [text, typingSpeed, isTyping]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && isTyping && (
        <span
          className={`inline-block w-2 h-4 ml-0.5 ${
            showTypingCursor ? cursorClassName : "opacity-0"
          }`}
        >
          |
        </span>
      )}
    </span>
  );
}
