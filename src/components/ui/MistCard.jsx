import React, { useEffect, useRef, useState } from 'react';
import { User } from 'lucide-react';
import { cn } from '../../utilities/cn';

/**
 * Color tone presets for MistCard / MistCardSurface.
 * Each tone provides a deep base (`a`), mid blend (`b`), frosted highlight (`c`), and halo glow (`g`).
 */
export const MIST_TONES = {
  blue: { a: '#08207C', b: '#1470F8', c: '#93C5FD', g: '#BFDBFE' },
  cyan: { a: '#0B3E78', b: '#0E78C8', c: '#99F4EE', g: '#CCF9F5' },
  emerald: { a: '#065F46', b: '#059669', c: '#A7F3D0', g: '#D1FAE5' },
  amber: { a: '#78350F', b: '#D97706', c: '#FDE68A', g: '#FEF3C7' },
  teal: { a: '#0F4C5C', b: '#0D9488', c: '#99F6E4', g: '#CCFBF1' },
  rose: { a: '#881337', b: '#E11D48', c: '#FECDD3', g: '#FFE4E6' },
  navy: { a: '#0F172A', b: '#1E293B', c: '#94A3B8', g: '#CBD5E1' },
};

const DEFAULT_PEOPLE = [
  {
    first: 'Dana',
    last: 'Kole',
    days: 12,
    face: 'https://cdn.21st.dev/assets/mirror/0f/0fc38f5aabadadcca35b71cc17fb6a18d342b20cdff4d6e28cb4985252c32583.webp',
    ...MIST_TONES.cyan,
  },
  {
    first: 'Ana',
    last: 'Ruiz',
    days: 5,
    face: 'https://cdn.21st.dev/assets/mirror/cb/cbf0b54b558072bf92137ecb7d81ecfd76570c7e8742774bbe968c4785828d49.webp',
    ...MIST_TONES.rose,
  },
  {
    first: 'Maya',
    last: 'Okafor',
    days: 3,
    face: 'https://cdn.21st.dev/assets/mirror/89/89faca1c1cfe31a445682b8c10d3893cbfd938ed8b0b3c88fe074841a783a095.webp',
    ...MIST_TONES.teal,
  },
];

function applyPointerLight(ref, event) {
  const el = ref.current;
  if (!el || event.pointerType === 'touch') return;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  el.style.setProperty(
    '--card-mist-mx',
    `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
  );
  el.style.setProperty(
    '--card-mist-my',
    `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
  );
}

/**
 * Responsive frosted-glass MistCard surface container for dashboard KPI cards,
 * feature highlights, and interactive blocks.
 */
export function MistCardSurface({
  children,
  tone = 'blue',
  palette,
  interactive = true,
  className,
  style,
  ...props
}) {
  const rootRef = useRef(null);
  const colors = palette || MIST_TONES[tone] || MIST_TONES.blue;

  return (
    <div
      ref={rootRef}
      onPointerMove={(e) => applyPointerLight(rootRef, e)}
      className={cn(
        'card-mist',
        interactive && 'card-mist--interactive',
        className
      )}
      style={{
        '--card-mist-a': colors.a,
        '--card-mist-b': colors.b,
        '--card-mist-c': colors.c,
        '--card-mist-g': colors.g,
        ...style,
      }}
      {...props}
    >
      <i className="card-mist__field card-mist__field--one" aria-hidden="true" />
      <i className="card-mist__field card-mist__field--two" aria-hidden="true" />
      <i className="card-mist__frost" aria-hidden="true" />
      <i className="card-mist__light" aria-hidden="true" />
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}

/**
 * Interactive cycling MistCard (JavaScript/JSX port of movin.design's MistCard).
 * Press the portrait oval (or use arrow keys when focused) to transition between items.
 */
export function MistCard({
  items = DEFAULT_PEOPLE,
  unit = 'days',
  className,
}) {
  const list = items.length > 0 ? items : DEFAULT_PEOPLE;
  const [idx, setIdx] = useState(0);
  const [changing, setChanging] = useState(false);
  const [moved, setMoved] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const rootRef = useRef(null);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const go = (dir) => {
    if (changing || list.length <= 1) return;
    const nextIdx = (idx + dir + list.length) % list.length;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) {
      setIdx(nextIdx);
      return;
    }

    setChanging(true);
    const nextItem = list[nextIdx];
    const ready = nextItem?.face
      ? (() => {
          const img = new Image();
          img.src = nextItem.face;
          return img.decode ? img.decode().catch(() => undefined) : Promise.resolve();
        })()
      : Promise.resolve();

    timerRef.current = window.setTimeout(() => {
      ready.then(() => {
        setIdx(nextIdx);
        setMoved(true);
        setChanging(false);
      });
    }, 300);
  };

  const onKeyDown = (event) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ];
    if (!dir) return;
    event.preventDefault();
    go(dir);
  };

  const current = list[idx];
  const next = list[(idx + 1) % list.length];
  const imageFailed = Boolean(brokenImages[current.face]);

  return (
    <section
      ref={rootRef}
      className={cn('card-mist card-mist__profile', className)}
      aria-label="Profile"
      data-changing={changing ? '' : undefined}
      data-in={moved ? '' : undefined}
      onPointerMove={(e) => applyPointerLight(rootRef, e)}
      style={{
        '--card-mist-a': current.a,
        '--card-mist-b': current.b,
        '--card-mist-c': current.c,
        '--card-mist-g': current.g,
      }}
    >
      <i className="card-mist__field card-mist__field--one" aria-hidden="true" />
      <i className="card-mist__field card-mist__field--two" aria-hidden="true" />
      <i className="card-mist__frost" aria-hidden="true" />
      <i className="card-mist__light" aria-hidden="true" />

      <div className="card-mist__copy" aria-hidden="true">
        <p className="card-mist__name">
          <span className="card-mist__line">
            <span key={`f${idx}`} style={{ '--i': 0 }}>
              {current.first}
            </span>
          </span>
          <span className="card-mist__line">
            <span key={`l${idx}`} style={{ '--i': 1 }}>
              {current.last}
            </span>
          </span>
        </p>

        <p className="card-mist__figure">
          <span key={`n${idx}`} className="card-mist__num">
            {current.value ?? current.days}
          </span>
          <span className="card-mist__unit">{current.unit || unit}</span>
        </p>
      </div>

      <button
        type="button"
        className="card-mist__oval flex items-center justify-center"
        aria-label={`Show ${next.first} ${next.last}`}
        onClick={() => go(1)}
        onKeyDown={onKeyDown}
      >
        {!imageFailed && current.face ? (
          <img
            className="card-mist__face"
            src={current.face}
            alt=""
            width={96}
            height={132}
            draggable={false}
            onError={() =>
              setBrokenImages((prev) => ({ ...prev, [current.face]: true }))
            }
          />
        ) : (
          <User className="h-9 w-9 text-white/85" aria-hidden="true" />
        )}
      </button>

      <p className="sr-only" aria-live="polite">
        {current.first} {current.last}, {current.value ?? current.days}{' '}
        {current.unit || unit}
      </p>
    </section>
  );
}
