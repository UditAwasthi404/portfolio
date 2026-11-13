"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";

export type SeasonFoliage = "autumn" | "ginkgo" | "sakura" | "ash";
export type PortfolioRealm = "tsushima" | "batman" | "axiom";

export const REALM_ORDER: PortfolioRealm[] = ["axiom", "tsushima", "batman"];
const DEFAULT_REALM: PortfolioRealm = "axiom";
const REALM_STORAGE_KEY = "portfolio-realm";
const REALM_CHANGE_EVENT = "portfolio-realm-change";

function readRealm(): PortfolioRealm {
  const saved = window.localStorage.getItem(REALM_STORAGE_KEY);
  return saved && (REALM_ORDER as string[]).includes(saved)
    ? (saved as PortfolioRealm)
    : DEFAULT_REALM;
}

function writeRealm(r: PortfolioRealm) {
  window.localStorage.setItem(REALM_STORAGE_KEY, r);
  window.dispatchEvent(new Event(REALM_CHANGE_EVENT));
}

function subscribeRealm(onChange: () => void) {
  window.addEventListener(REALM_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(REALM_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

interface TsushimaContextValue {
  realm: PortfolioRealm;
  setRealm: (r: PortfolioRealm) => void;
  toggleRealm: () => void;
  detectiveVision: boolean;
  toggleDetectiveVision: () => void;
  batSignalActive: boolean;
  toggleBatSignal: () => void;
  kurosawaMode: boolean;
  toggleKurosawa: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  foliage: SeasonFoliage;
  setFoliage: (f: SeasonFoliage) => void;
  windGustActive: boolean;
  summonGuidingWind: () => void;
  playTaikoDrum: () => void;
  playKatanaSlash: () => void;
  playFluteChime: () => void;
  playSonarPulse: () => void;
}

const TsushimaContext = createContext<TsushimaContextValue | null>(null);

export function useTsushima() {
  const ctx = useContext(TsushimaContext);
  if (!ctx) {
    throw new Error("useTsushima must be used inside TsushimaProvider");
  }
  return ctx;
}

export function TsushimaProvider({ children }: { children: React.ReactNode }) {
  const realm = useSyncExternalStore(
    subscribeRealm,
    readRealm,
    () => DEFAULT_REALM
  );
  const [detectiveVision, setDetectiveVision] = useState(false);
  const [batSignalActive, setBatSignalActive] = useState(true);
  const [kurosawaMode, setKurosawaMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [foliage, setFoliage] = useState<SeasonFoliage>("autumn");
  const [windGustActive, setWindGustActive] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const setRealm = useCallback((r: PortfolioRealm) => {
    writeRealm(r);
  }, []);

  const toggleRealm = useCallback(() => {
    const current = readRealm();
    writeRealm(
      REALM_ORDER[(REALM_ORDER.indexOf(current) + 1) % REALM_ORDER.length]
    );
  }, []);

  const toggleDetectiveVision = useCallback(() => {
    setDetectiveVision((prev) => !prev);
  }, []);

  const toggleBatSignal = useCallback(() => {
    setBatSignalActive((prev) => !prev);
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTaikoDrum = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.65);

    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }, [soundEnabled, ensureAudioContext]);

  const playKatanaSlash = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(2200, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.35);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }, [soundEnabled, ensureAudioContext]);

  const playFluteChime = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [440, 528, 660];
    const freq = freqs[Math.floor(Math.random() * freqs.length)];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.5);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }, [soundEnabled, ensureAudioContext]);

  const playSonarPulse = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1120, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.32);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }, [soundEnabled, ensureAudioContext]);

  const playWindWhoosh = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 1.4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(280, now);
    filter.frequency.exponentialRampToValueAtTime(720, now + 0.5);
    filter.frequency.exponentialRampToValueAtTime(220, now + 1.35);
    filter.Q.setValueAtTime(2.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 1.4);
  }, [soundEnabled, ensureAudioContext]);

  const summonGuidingWind = useCallback(() => {
    setWindGustActive(true);
    playWindWhoosh();
    setTimeout(() => {
      setWindGustActive(false);
    }, 2200);
  }, [playWindWhoosh]);

  const toggleKurosawa = useCallback(() => {
    setKurosawaMode((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        const ctx = ensureAudioContext();
        if (ctx) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(110, now);
          osc.frequency.exponentialRampToValueAtTime(42, now + 0.6);
          g.gain.setValueAtTime(0.3, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.75);
        }
      }
      return next;
    });
  }, [ensureAudioContext]);

  // Keyboard shortcuts: T = Toggle Theme, G = Wind/Sonar, K = Kurosawa/Detective
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key.toLowerCase() === "t") {
        toggleRealm();
      } else if (e.key.toLowerCase() === "g") {
        summonGuidingWind();
      } else if (e.key.toLowerCase() === "k") {
        if (realm === "batman") {
          toggleDetectiveVision();
        } else {
          toggleKurosawa();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [summonGuidingWind, toggleKurosawa, toggleDetectiveVision, toggleRealm, realm]);

  const rootClass = [
    "tsushima-root",
    `realm-${realm}`,
    kurosawaMode && realm === "tsushima" ? "kurosawa-active" : "",
    detectiveVision && realm === "batman" ? "detective-vision-active" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <TsushimaContext.Provider
      value={{
        realm,
        setRealm,
        toggleRealm,
        detectiveVision,
        toggleDetectiveVision,
        batSignalActive,
        toggleBatSignal,
        kurosawaMode,
        toggleKurosawa,
        soundEnabled,
        toggleSound,
        foliage,
        setFoliage,
        windGustActive,
        summonGuidingWind,
        playTaikoDrum,
        playKatanaSlash,
        playFluteChime,
        playSonarPulse,
      }}
    >
      <div className={rootClass}>{children}</div>
    </TsushimaContext.Provider>
  );
}
