"use client";

import { useState } from "react";

/** Replays the before and after of the Redis queue change in real time. */
export function QueueDemo() {
  const [run, setRun] = useState(0);
  const [running, setRunning] = useState(false);

  function send() {
    setRun((n) => n + 1);
    setRunning(true);
  }

  return (
    <figure className="demo" data-running={running || undefined}>
      <div className="lanes" key={run}>
        <div className="lane">
          <p>
            <span>Before, the shopper waits for all the work</span>
            <strong>3 s</strong>
          </p>
          <div className="track">
            <i className="bar wait slow" onAnimationEnd={() => setRunning(false)} />
          </div>
        </div>
        <div className="lane">
          <p>
            <span>After, a queue worker finishes it in the background</span>
            <strong>0.3 s</strong>
          </p>
          <div className="track">
            <i className="bar wait fast" />
            <i className="bar work" />
          </div>
        </div>
      </div>
      <button type="button" onClick={send} disabled={running}>
        {running ? "Sending" : run ? "Send it again" : "Send a request"}
      </button>
      <figcaption>
        Plays at real speed. Response times are the approximate figures I measured; the length of the background work is
        illustrative.
      </figcaption>
    </figure>
  );
}
