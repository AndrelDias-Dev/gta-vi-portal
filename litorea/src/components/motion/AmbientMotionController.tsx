"use client";

import { useEffect, useSyncExternalStore } from "react";
import styles from "./AmbientMotionController.module.css";

const preferenceKey = "litorea-ambient-paused";
const preferenceEvent = "litorea-ambient-preference";
let memoryPaused = false;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(preferenceEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(preferenceEvent, onChange);
  };
}

function getPaused() {
  try {
    return window.localStorage.getItem(preferenceKey) === "true";
  } catch {
    return memoryPaused;
  }
}

export function AmbientMotionController() {
  const paused = useSyncExternalStore(subscribe, getPaused, () => true);

  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-ambient-scene]"));
    const visible = new Set<HTMLElement>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 64rem)");

    function sync() {
      const canMove = paused === false && !reduced.matches && desktop.matches && document.visibilityState === "visible";
      for (const scene of scenes) {
        scene.dataset.ambientActive = String(canMove && visible.has(scene));
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const scene = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(scene);
        else visible.delete(scene);
      }
      sync();
    }, { threshold: 0.05 });

    scenes.forEach((scene) => observer.observe(scene));
    reduced.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      scenes.forEach((scene) => delete scene.dataset.ambientActive);
    };
  }, [paused]);

  function toggle() {
    const next = !paused;
    memoryPaused = next;
    try {
      window.localStorage.setItem(preferenceKey, String(next));
    } catch {
      // The in-memory preference still works for this visit.
    }
    window.dispatchEvent(new Event(preferenceEvent));
  }

  return (
    <button type="button" className={styles.control} aria-pressed={paused} onClick={toggle}>
      {paused ? "Ativar movimento" : "Pausar movimento"}
    </button>
  );
}
