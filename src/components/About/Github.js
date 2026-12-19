import React, { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";
import { SectionHeading } from "../Layout/PageShell";
import { Reveal } from "../Home/MotionPrimitives";

const USERNAME = "sephml";
const CACHE_KEY = `github-contributions:${USERNAME}`;

const THEME = {
  level0: "#25323a",
  level1: "#665026",
  level2: "#aa7025",
  level3: "#e7a42f",
  level4: "#ffcf53",
};

function byDateAscending(a, b) {
  return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
}

async function fetchContributions(username) {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
  );
  if (!res.ok) throw new Error(`contributions API responded ${res.status}`);
  const json = await res.json();
  return [...json.contributions].sort(byDateAscending);
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(days) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(days));
  } catch {
    // private browsing / storage disabled — fine to skip caching
  }
}

export default function Github() {
  const [data, setData] = useState(() => readCache());
  const [stale, setStale] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchContributions(USERNAME)
      .then((days) => {
        if (cancelled) return;
        setData(days);
        setStale(false);
        writeCache(days);
      })
      .catch((err) => {
        // github-contributions-api.jogruber.de is a single-maintainer service
        // that occasionally goes down; fall back to the last good snapshot
        // instead of showing a dead panel.
        console.error("Unable to fetch GitHub contribution data.", err);
        if (cancelled) return;
        const cached = readCache();
        if (cached) {
          setData(cached);
          setStale(true);
        } else {
          setError(err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <SectionHeading index="03 / CONSISTENCY" title="Days I" accent="code" />
      <Reveal className="github-panel portfolio-panel">
        <div className="github-panel-top">
          <span>sephml / contributions</span>
          <a
            href="https://github.com/sephml"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub ↗
          </a>
        </div>
        <div className="github-calendar-scroll">
          {error ? (
            <i>
              GitHub's contribution data is temporarily unavailable. Check
              back soon.
            </i>
          ) : (
            <>
              <ActivityCalendar
                data={data ?? []}
                loading={!data}
                blockSize={13}
                blockMargin={4}
                theme={THEME}
                fontSize={11}
                style={{ color: "#aeb7b7" }}
              />
              {stale && (
                <p className="github-panel-stale-note">
                  Showing a cached snapshot — live data is temporarily
                  unavailable.
                </p>
              )}
            </>
          )}
        </div>
      </Reveal>
    </>
  );
}
