"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "jaam_timer_12hr";
const DURATION_MS = 12 * 60 * 60 * 1000;

type TimeLeft = { hours: string; minutes: string; seconds: string };

const ZERO: TimeLeft = { hours: "00", minutes: "00", seconds: "00" };

const pad = (n: number) => String(n).padStart(2, "0");

/** Reads the offer end time for this browser tab, starting a fresh 12h window if none. */
function getEndTime(): number {
  try {
    const saved = Number(sessionStorage.getItem(STORAGE_KEY));
    if (saved > 0) return saved;
    const end = Date.now() + DURATION_MS;
    sessionStorage.setItem(STORAGE_KEY, String(end));
    return end;
  } catch {
    // sessionStorage can be unavailable (e.g. some private modes).
    return Date.now() + DURATION_MS;
  }
}

function timeLeftUntil(end: number): TimeLeft {
  const diff = end - Date.now();
  if (diff <= 0) return ZERO;
  return {
    hours: pad(Math.floor((diff / 3_600_000) % 24)),
    minutes: pad(Math.floor((diff / 60_000) % 60)),
    seconds: pad(Math.floor((diff / 1000) % 60)),
  };
}

/** "ऑफर खत्म होने में" countdown: a 12-hour window per browser session. */
export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(ZERO);

  useEffect(() => {
    const end = getEndTime();
    const tick = () => setTimeLeft(timeLeftUntil(end));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="offer-timer-pro jaam-section">
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="timer-heading">ऑफर खत्म होने में</div>
            <div className="timer-boxes" role="timer" aria-live="off">
              <div className="time-card">
                <span>{timeLeft.hours}</span>
                <label>HOURS</label>
              </div>
              <div className="colon">:</div>
              <div className="time-card">
                <span>{timeLeft.minutes}</span>
                <label>MINUTES</label>
              </div>
              <div className="colon">:</div>
              <div className="time-card">
                <span>{timeLeft.seconds}</span>
                <label>SECONDS</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
