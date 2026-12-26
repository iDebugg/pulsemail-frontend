import { useCallback, useEffect, useRef, useState } from "react";

/** One toast at a time; a new message replaces the old one and resets the timer. */
export function useToast(duration = 3200) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const show = useCallback((msg, type = "success") => {
    clearTimeout(timer.current);
    setToast({ msg, type, key: Date.now() });
    timer.current = setTimeout(() => setToast(null), duration);
  }, [duration]);

  useEffect(() => () => clearTimeout(timer.current), []);
  return [toast, show];
}
