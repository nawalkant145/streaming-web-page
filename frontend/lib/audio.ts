export async function initAudio(
  audioCtx: AudioContext,
  analyser: AnalyserNode
) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  const source = audioCtx.createMediaStreamSource(stream);
  source.connect(analyser);

  const ws = new WebSocket("ws://localhost:8080/audio");

  

ws.onopen = () => console.log("✅ WebSocket connected");
ws.onerror = (e) => console.error("❌ WebSocket error", e);
ws.onclose = () => console.warn("⚠️ WebSocket closed");


  const recorder = new MediaRecorder(stream, {
    mimeType: "audio/webm",
  });

  recorder.ondataavailable = (e) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(e.data);
    }
  };

  recorder.start(100);
}
