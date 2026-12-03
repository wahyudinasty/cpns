import { useEffect, useState } from 'react';

/** true bila halaman sudah di-scroll melewati `threshold` px. */
export function useScrolled(threshold = 8): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/** true bila pengguna meminta animasi dikurangi. */
export function usePrefersReducedMotion(): boolean {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Hitung mundur berulang (detik). Saat mencapai 0 kembali ke `startSeconds`.
 * Berhenti bila `paused` true.
 */
export function useLoopingCountdown(startSeconds: number, paused = false): number {
  const [left, setLeft] = useState(startSeconds);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setLeft((prev) => (prev > 0 ? prev - 1 : startSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [startSeconds, paused]);
  return left;
}
