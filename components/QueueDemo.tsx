"use client";

import { useState } from "react";
import type { Copy } from "@/lib/copy";

/** Replays the before and after of the Redis queue change in real time. */
export function QueueDemo({ t }: { t: Copy["demo"] }) {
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
            <span>{t.before}</span>
            <strong>{t.beforeTime}</strong>
          </p>
          <div className="track">
            <i className="bar wait slow" onAnimationEnd={() => setRunning(false)} />
          </div>
        </div>
        <div className="lane">
          <p>
            <span>{t.after}</span>
            <strong>{t.afterTime}</strong>
          </p>
          <div className="track">
            <i className="bar wait fast" />
            <i className="bar work" />
          </div>
        </div>
      </div>
      <button className="button" type="button" onClick={send} disabled={running}>
        {running ? t.sending : run ? t.again : t.send}
      </button>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
