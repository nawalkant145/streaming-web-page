"use client";
import { useEffect, useRef } from "react";

export default function CircularVisualizer({
  analyser,
}: {
  analyser: AnalyserNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 🔥 IMPORTANT: set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      requestAnimationFrame(draw);

      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = 120;
      const bars = 120;

      for (let i = 0; i < bars; i++) {
        const value = dataArray[i];
        const angle = (i / bars) * Math.PI * 2;

        const barHeight = value * 0.9;

        const x1 = cx + Math.cos(angle) * radius;
        const y1 = cy + Math.sin(angle) * radius;

        const x2 = cx + Math.cos(angle) * (radius + barHeight);
        const y2 = cy + Math.sin(angle) * (radius + barHeight);

        ctx.strokeStyle = `hsl(${i * 3}, 100%, 60%)`;
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    };

    draw();
  }, [analyser]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 bg-black"
    />
  );
}
