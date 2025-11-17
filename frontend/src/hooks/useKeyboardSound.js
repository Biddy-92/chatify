

// audio setup
// const keyStrokeSounds = [
//   new Audio("/sounds/keystroke1.mp3"),
//   new Audio("/sounds/keystroke2.mp3"),
//   new Audio("/sounds/keystroke3.mp3"),
//   new Audio("/sounds/keystroke4.mp3"),
// ];

// function useKeyboardSound() {
//   const playRandomKeyStrokeSound = () => {
//     const randomSound = keyStrokeSounds[Math.floor(Math.random() * keyStrokeSounds.length)];

//     randomSound.currentTime = 0; // this is for a better UX, def add this
//     randomSound.play().catch((error) => console.log("Audio play failed:", error));
//   };

//   return { playRandomKeyStrokeSound };
// }

// export default useKeyboardSound;


// chatgpt


import { useEffect, useRef } from "react";

function useKeyboardSound() {
  const audioCtxRef = useRef(null);
  const buffersRef = useRef([]); // <- FIX: store buffers here

  useEffect(() => {
    audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();

    const loadSound = async (url) => {
      const res = await fetch(url);
      const arr = await res.arrayBuffer();
      return await audioCtxRef.current.decodeAudioData(arr);
    };

    Promise.all([
      loadSound("/sounds/keystroke1.mp3"),
      loadSound("/sounds/keystroke2.mp3"),
      loadSound("/sounds/keystroke3.mp3"),
      loadSound("/sounds/keystroke4.mp3"),
    ]).then((loadedBuffers) => {
      buffersRef.current = loadedBuffers; // <- HERE
    });
  }, []);

  const playRandomKeyStrokeSound = () => {
    const buffers = buffersRef.current;
    if (!buffers.length) return; // still loading

    const randomBuffer = buffers[Math.floor(Math.random() * buffers.length)];

    const source = audioCtxRef.current.createBufferSource();
    source.buffer = randomBuffer;
    source.connect(audioCtxRef.current.destination);
    source.start(0); // ultra-fast, 0 delay
  };

  return { playRandomKeyStrokeSound };
}

export default useKeyboardSound;
