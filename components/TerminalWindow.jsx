"use client";

import { useState, useEffect } from "react";
import { Terminal } from "lucide-react";

export default function TerminalWindow({
  commands,
  typingSpeed = 50,
  prompt = "ganpat@dev:~$",
  title = "Terminal",
}) {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Blink cursor
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (lineIndex >= commands.length) return;

    const currentCommand = commands[lineIndex];

    if (charIndex < currentCommand.length) {
      // Still typing current line
      const timer = setTimeout(() => {
        setCurrentLine(currentCommand.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, typingSpeed);

      return () => clearTimeout(timer);
    } else {
      // Finished typing current line
      const timer = setTimeout(() => {
        setDisplayedLines((prevLines) => [
          ...prevLines,
          prompt + " " + currentLine,
        ]);
        setCurrentLine("");
        setCharIndex(0);
        setLineIndex((prevIndex) => prevIndex + 1);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [commands, lineIndex, charIndex, currentLine, prompt, typingSpeed]);

  return (
    <div className="w-full min-h-96 rounded-lg overflow-hidden border bg-zinc-900/5 border-zinc-800  backdrop-blur-xs shadow-lg">
      {/* Terminal header */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800">
        <div className="flex items-center space-x-2">
          <Terminal className="h-4 w-4 text-green-500" />
          <span className="text-xs text-zinc-300">{title}</span>
        </div>
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>

      {/* Terminal content */}
      <div className="p-4 font-mono text-sm text-green-500 overflow-auto max-h-[300px]">
        {displayedLines.map((line, index) => (
          <div key={index} className="whitespace-pre-wrap break-all">
            {line}
          </div>
        ))}
        {lineIndex < commands.length && (
          <div className="whitespace-pre-wrap break-all">
            {prompt} {currentLine}
            <span
              className={`inline-block w-2 h-4 bg-green-500 ml-0.5 ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            ></span>
          </div>
        )}
      </div>
    </div>
  );
}
