"use client";
import { useEffect, useState } from "react";
import CircularVisualizer from "./components/CircularVisualizer";
import { initAudio } from "../lib/audio";

export default function Home() {
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [started, setStarted] = useState(false);

  const startAudio = async () => {
    const audioCtx = new AudioContext();

    // 🔥 THIS IS THE KEY LINE
    await audioCtx.resume();

    const analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 256;

    await initAudio(audioCtx, analyserNode);
    setAnalyser(analyserNode);
    setStarted(true);
  };

  return (
    <main className="fixed inset-0 bg-black text-white">
      {!started && (
        <button
          onClick={startAudio}
          className="absolute inset-0 flex items-center justify-center text-xl font-semibold bg-black"
        >
          ▶ Click to Start Audio Visualizer
        </button>
      )}

      {analyser && <CircularVisualizer analyser={analyser} />}
    </main>
  );
}
