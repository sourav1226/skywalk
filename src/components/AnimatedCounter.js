import React, { useEffect, useRef, useState } from 'react';

export default function Counter({
  target = 100,
  duration = 2000,
  withPlus = false,
  as: Tag = 'h4',
  className = '',
}) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const stepTime = Math.floor(duration / target);
          const counter = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= target) clearInterval(counter);
          }, stepTime);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [target, duration]);

  return (
    <Tag ref={ref} className={className}>
      {count}
      {withPlus && '+'}
    </Tag>
  );
}
