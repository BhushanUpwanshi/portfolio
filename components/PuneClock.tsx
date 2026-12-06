'use client';

import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });

export default function PuneClock() {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <b className="mono">{time}</b>;
}
