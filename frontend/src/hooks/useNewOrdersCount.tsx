import { useEffect, useRef, useState } from "react";
import { adminApi } from "../api/admin";
import { useAuth } from "../context/AuthContext";

const POLL_INTERVAL = 30_000; // 30 сек

export function useNewOrdersCount() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);
  const prevRef = useRef<number | null>(null);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      setCount(0);
      prevRef.current = null;
      return;
    }

    let cancelled = false;

    const tick = async () => {
      try {
        const stats = await adminApi.stats();
        if (cancelled) return;

        // если число новых заказов ВЫРОСЛО — кидаем пуш
        if (prevRef.current !== null && stats.new > prevRef.current) {
          const diff = stats.new - prevRef.current;
          fireBrowserNotification(diff);
        }

        setCount(stats.new);
        prevRef.current = stats.new;
      } catch {
        // тихо игнорируем — сеть может моргать
      }
    };

    tick();
    const id = setInterval(tick, POLL_INTERVAL);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [user]);

  return count;
}

function fireBrowserNotification(diff: number) {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;

  const title =
    diff === 1 ? "Новый заказ в WARBORN EAST" : `${diff} новых заказа`;

  try {
    new Notification(title, {
      body: "Открой админ-панель, чтобы посмотреть",
      icon: "/logo.svg",
      tag: "warborn-new-order", // не спамит, если несколько подряд
    });
  } catch {
    // некоторые браузеры не дают создать Notification без service worker
  }
}