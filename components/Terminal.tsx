import React, { useState, useEffect, useRef, KeyboardEvent, ChangeEvent } from "react";
import { CommandType, TerminalLine } from "../types";
import {
  AVAILABLE_COMMANDS,
  PROJECTS,
  EXPERIENCE,
  SKILLS,
  EDUCATION,
  WELCOME_MESSAGE,
  USER_NAME,
  HOST_NAME,
  FULL_NAME,
} from "../constants";
import { generateAIResponse } from "../services/geminiService";

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ------------------------------
     Initialize welcome message
  ------------------------------ */
  useEffect(() => {
    setHistory(
      WELCOME_MESSAGE.map((msg, i) => ({
        id: `welcome-${i}`,
        type: "output",
        content: <span className="text-white">{msg}</span>,
      }))
    );
  }, []);

  /* ------------------------------
      Auto-scroll to bottom
  ------------------------------ */
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history]);

  /* ------------------------------
          Focus on click
  ------------------------------ */
  const handleTerminalClick = () => inputRef.current?.focus();

  /* ------------------------------
      Main command processor
  ------------------------------ */
  const processCommand = async (cmdString: string) => {
    const [cmd, ...rest] = cmdString.trim().split(" ");
    const args = rest.join(" ").trim();
    const lowerCmd = cmd.toLowerCase();

    const addOutput = (content: React.ReactNode) => {
      setHistory((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "input",
          content: cmdString,
          promptLabel: `${USER_NAME}@${HOST_NAME}:~$`,
        },
        {
          id: (Date.now() + 1).toString(),
          type: "output",
          content,
        },
      ]);
    };

    switch (lowerCmd) {
      case CommandType.HELP:
        return addOutput(
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {AVAILABLE_COMMANDS.map((c) => (
              <span key={c} className="text-white">
                {c}
              </span>
            ))}
          </div>
        );

      case CommandType.ABOUT:
        return addOutput(
          <div className="max-w-xl text-gray-300 leading-relaxed">
            <p>
              I am <span className="text-green-400">{FULL_NAME}</span>, a Computer Science graduate
              from JKUAT and dedicated software developer passionate about shipping real-world
              solutions.
            </p>
            <p className="mt-2">
              I work across full-stack development, machine learning, and data analysis—partnering
              with teams to contribute technical expertise, fresh ideas, and collaborative energy.
            </p>
          </div>
        );

      case CommandType.SKILLS:
        return addOutput(
          <div className="flex flex-col gap-1">
            {SKILLS.map((skill, i) => (
              <span key={i} className="text-yellow-400">
                {skill}
              </span>
            ))}
          </div>
        );

      case CommandType.PROJECTS:
        return addOutput(
          <div className="flex flex-col gap-4">
            {PROJECTS.map((p, i) => (
              <div key={i} className="border-l-2 border-green-700 pl-3">
                <div className="text-blue-400 font-bold">{p.name}</div>
                <div className="text-gray-400 text-sm">{p.description}</div>
                <div className="text-green-700 text-xs mt-1">[{p.tech.join(", ")}]</div>

                {p.link && (
                  <a
                    href={`https://${p.link}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-500 underline text-xs hover:text-green-300"
                  >
                    link → {p.link}
                  </a>
                )}
              </div>
            ))}
          </div>
        );

      case CommandType.EXPERIENCE:
        return addOutput(
          <div className="flex flex-col gap-4">
            {EXPERIENCE.map((e, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline flex-wrap">
                  <span className="text-purple-400 font-bold">{e.role}</span>
                  <span className="text-gray-500 text-sm">@{e.company}</span>
                </div>
                <div className="text-gray-600 text-xs">{e.period}</div>
                <p className="text-gray-300 text-sm">{e.description}</p>
              </div>
            ))}
          </div>
        );

      case CommandType.EDUCATION:
        return addOutput(
          <div className="flex flex-col gap-1">
            {EDUCATION.map((line, i) => (
              <span key={i} className="text-white">
                {line}
              </span>
            ))}
          </div>
        );

      case CommandType.CONTACT:
        return addOutput(
          <div className="flex flex-col gap-1 text-gray-300">
            <span>
              Email:{" "}
              <a href="mailto:abdirahman.hudayfa@gmail.com" className="text-blue-400 underline">
                abdirahman.hudayfa@gmail.com
              </a>
            </span>
            <span>Phone: +254 746 238 369</span>
            <span>Location: 8th Street Eastleigh, Nairobi</span>
            <span>
              GitHub:{" "}
              <a href="https://github.com/abdirahmanfarah" className="text-blue-400 underline">
                github.com/abdirahmanfarah
              </a>
            </span>
            <span>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/abdirahmanmanka2030"
                className="text-blue-400 underline"
              >
                linkedin.com/in/abdirahmanmanka2030
              </a>
            </span>
          </div>
        );

      case CommandType.SUDO:
        return addOutput(
          <span className="text-red-500 font-bold">Permission denied. You are not root.</span>
        );

      case CommandType.CLEAR:
        return setHistory([]);

      case CommandType.ASK:
        if (!args) {
          return addOutput(
            <span className="text-yellow-500">Usage: ask [your question]</span>
          );
        }

        setIsProcessing(true);

        setHistory((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "input",
            content: cmdString,
            promptLabel: `${USER_NAME}@${HOST_NAME}:~$`,
          },
        ]);

        setInput("");

        const aiReply = await generateAIResponse(args);

        setIsProcessing(false);

        return setHistory((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            type: "output",
            content: (
              <span className="text-cyan-300 whitespace-pre-wrap">{aiReply}</span>
            ),
          },
        ]);

      default:
        return addOutput(
          <span className="text-red-400">
            Command not found: {lowerCmd}. Type{" "}
            <span className="text-white font-bold">help</span> for commands.
          </span>
        );
    }
  };

  /* ------------------------------
           Key handler
  ------------------------------ */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isProcessing) {
      processCommand(input);
      setInput("");
    }
  };

  /* ------------------------------
           UI Rendering
  ------------------------------ */
  return (
    <div
      className="h-full w-full bg-black p-4 flex flex-col overflow-hidden"
      onClick={handleTerminalClick}
    >
      <div className="hidden md:block text-green-700 text-sm mb-4 pb-2 border-b border-green-900">
        {AVAILABLE_COMMANDS.join(" | ")}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto font-mono text-sm md:text-base space-y-2"
      >
        {history.map((line) => (
          <div key={line.id} className={line.type === "input" ? "mt-4" : "mt-1"}>
            {line.type === "input" && (
              <span className="text-blue-400 font-bold mr-2">{line.promptLabel}</span>
            )}
            <span className={line.type === "input" ? "text-green-400" : ""}>
              {line.content}
            </span>
          </div>
        ))}

        {/* Input Line */}
        <div className="flex items-center mt-4">
          <span className="hidden sm:inline text-blue-400 font-bold mr-2">
            {USER_NAME}@{HOST_NAME}:~$
          </span>
          <span className="sm:hidden text-blue-400 font-bold mr-2">~$</span>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              value={input}
              disabled={isProcessing}
              autoFocus
              autoComplete="off"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent text-green-500 outline-none absolute top-0 left-0 opacity-0 md:opacity-100 md:relative"
            />

            {/* Mobile fake cursor */}
            <span className="text-green-500 md:hidden pointer-events-none">
              {input}
              <span className="w-2 h-4 bg-green-500 inline-block ml-1 animate-pulse"></span>
            </span>
          </div>
        </div>

        {isProcessing && (
          <p className="text-cyan-600 animate-pulse mt-2">
            Neural link active... processing...
          </p>
        )}
      </div>
    </div>
  );
};

export default Terminal;
