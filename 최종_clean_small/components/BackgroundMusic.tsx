'use client';

import { useEffect, useRef } from 'react';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio('/bgm.mp3');
    audio.loop = true;
    audio.volume = 0.25; // 소리 크면 0.15로 낮춰도 됨
    audio.preload = 'auto';
    audioRef.current = audio;

    // 자동재생 1차 시도
    audio.play().then(() => {
      startedRef.current = true;
    }).catch(() => {});

    // 첫 클릭(어디든)에서 재생
    const start = async () => {
      if (startedRef.current) return;
      startedRef.current = true;

      try {
        await audio.play();
      } catch {
        startedRef.current = false;
        return;
      }

      window.removeEventListener('pointerdown', start, true);
      window.removeEventListener('touchstart', start, true);
      window.removeEventListener('keydown', start, true);
    };

    window.addEventListener('pointerdown', start, true);
    window.addEventListener('touchstart', start, true);
    window.addEventListener('keydown', start, true);

    return () => {
      window.removeEventListener('pointerdown', start, true);
      window.removeEventListener('touchstart', start, true);
      window.removeEventListener('keydown', start, true);
      audio.pause();
      audio.src = '';
    };
  }, []);

  return null; // 화면에 아무것도 안 보임
}
