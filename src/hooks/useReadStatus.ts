'use client';

import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'wailor-read-mines';

export function useReadStatus() {
  const [readMines, setReadMines] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setReadMines(new Set(JSON.parse(stored)));
      }
    } catch {
      // ignore localStorage errors
    }
  }, []);

  const markAsRead = useCallback((mineId: string) => {
    setReadMines((prev) => {
      const next = new Set(prev);
      next.add(mineId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const isUnread = useCallback(
    (mineId: string, hasRecentChange: boolean) => {
      return hasRecentChange && !readMines.has(mineId);
    },
    [readMines]
  );

  return { readMines, markAsRead, isUnread };
}
