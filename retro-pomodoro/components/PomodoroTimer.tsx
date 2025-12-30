'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface PomodoroTimerProps {
  theme: 'astronaut' | 'runner' | 'physics';
  backgroundColor: string;
  accentColor: string;
  buttonColor: string;
  textColor: string;
  icon: string;
  title: string;
}

export default function PomodoroTimer({
  theme,
  backgroundColor,
  accentColor,
  buttonColor,
  textColor,
  icon,
  title
}: PomodoroTimerProps) {
  const WORK_MIN = 25;
  const SHORT_BREAK_MIN = 5;
  const LONG_BREAK_MIN = 20;

  const [timeLeft, setTimeLeft] = useState(WORK_MIN * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [reps, setReps] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer completed
      handleTimerComplete();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    const nextRep = reps + 1;
    setReps(nextRep);

    // Play a beep sound (browser notification)
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('Pomodoro Timer', {
          body: mode === 'work' ? 'Work session complete! Take a break.' : 'Break complete! Ready to work?',
        });
      }
    }

    // Determine next mode
    if (nextRep % 8 === 0) {
      // Long break after 4 work sessions
      setMode('longBreak');
      setTimeLeft(LONG_BREAK_MIN * 60);
    } else if (nextRep % 2 === 0) {
      // Short break after work
      setMode('shortBreak');
      setTimeLeft(SHORT_BREAK_MIN * 60);
    } else {
      // Work session
      setMode('work');
      setTimeLeft(WORK_MIN * 60);
      setCompletedSessions(Math.floor(nextRep / 2));
    }
  };

  const startTimer = () => {
    // Request notification permission
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setReps(0);
    setCompletedSessions(0);
    setMode('work');
    setTimeLeft(WORK_MIN * 60);
  };

  const skipTimer = () => {
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeText = () => {
    switch (mode) {
      case 'work':
        return 'WORK TIME';
      case 'shortBreak':
        return 'SHORT BREAK';
      case 'longBreak':
        return 'LONG BREAK';
    }
  };

  const getModeColor = () => {
    switch (mode) {
      case 'work':
        return 'text-red-400';
      case 'shortBreak':
        return 'text-green-400';
      case 'longBreak':
        return 'text-blue-400';
    }
  };

  return (
    <div className={`min-h-screen ${backgroundColor} flex items-center justify-center p-4 crt-screen scanlines`}>
      <div className="max-w-2xl w-full">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/" className={`inline-block ${buttonColor} ${textColor} px-6 py-3 rounded-lg retro-button retro-text font-bold`}>
            ← BACK
          </Link>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <div className="text-8xl mb-4 glow">{icon}</div>
          <h1 className={`text-5xl font-bold ${accentColor} mb-2 retro-text pixel-text`}>
            {title}
          </h1>
        </div>

        {/* Timer Display */}
        <div className={`${accentColor.replace('text-', 'bg-').replace('-400', '-900').replace('-300', '-900')} border-4 ${accentColor.replace('text-', 'border-')} rounded-lg p-12 mb-8 shadow-2xl`}>
          <div className="text-center">
            <div className={`text-2xl font-bold ${getModeColor()} mb-4 retro-text`}>
              {getModeText()}
            </div>
            <div className={`text-8xl font-bold ${textColor} retro-text font-mono glow`}>
              {formatTime(timeLeft)}
            </div>

            {/* Progress Bar */}
            <div className="mt-8 bg-black/30 h-4 rounded-full overflow-hidden">
              <div
                className={`h-full ${accentColor.replace('text-', 'bg-')} transition-all duration-1000`}
                style={{
                  width: `${((mode === 'work' ? WORK_MIN * 60 : mode === 'shortBreak' ? SHORT_BREAK_MIN * 60 : LONG_BREAK_MIN * 60) - timeLeft) / (mode === 'work' ? WORK_MIN * 60 : mode === 'shortBreak' ? SHORT_BREAK_MIN * 60 : LONG_BREAK_MIN * 60) * 100}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-8">
          {!isRunning ? (
            <button
              onClick={startTimer}
              className={`${buttonColor} ${textColor} px-8 py-4 rounded-lg retro-button text-2xl font-bold retro-text`}
            >
              START
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className={`${buttonColor} ${textColor} px-8 py-4 rounded-lg retro-button text-2xl font-bold retro-text`}
            >
              PAUSE
            </button>
          )}
          <button
            onClick={resetTimer}
            className={`${buttonColor} ${textColor} px-8 py-4 rounded-lg retro-button text-2xl font-bold retro-text`}
          >
            RESET
          </button>
          <button
            onClick={skipTimer}
            className={`${buttonColor} ${textColor} px-8 py-4 rounded-lg retro-button text-2xl font-bold retro-text`}
          >
            SKIP
          </button>
        </div>

        {/* Session Counter */}
        <div className="text-center">
          <div className={`text-2xl font-bold ${accentColor} retro-text mb-4`}>
            COMPLETED SESSIONS: {completedSessions}
          </div>
          <div className="flex justify-center gap-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 ${accentColor.replace('text-', 'border-')} ${
                  i < completedSessions ? accentColor.replace('text-', 'bg-') : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className={`mt-12 text-center ${textColor} opacity-75`}>
          <p className="text-sm retro-text">
            🎯 Work: {WORK_MIN} min • ☕ Short Break: {SHORT_BREAK_MIN} min • 🌟 Long Break: {LONG_BREAK_MIN} min
          </p>
        </div>
      </div>
    </div>
  );
}
