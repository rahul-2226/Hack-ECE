import * as React from 'react';
import { Link } from 'react-router-dom';
import { Slot } from '@radix-ui/react-slot';
import { AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../../utilities/cn';

/**
 * 12 Floating 3D ECE Silicon Chips across 3 depth layers:
 * Deep bokeh (background), sharp focal plane (around bezel), near foreground bokeh.
 * Driven by a continuous 60fps requestAnimationFrame loop matching the original
 * 3D Prism engine's drift, rotation, mouse parallax, and submit surge impulse.
 */
const CHIPS_3D = [
  // Deep background bokeh layer
  { id: 'c1', label: 'RISC-V', sub: 'SoC 64', kind: 'qfp', x: -42, y: -36, z: -260, size: 156, rx: 18, ry: 22, rz: -18, blur: 6.5, opacity: 0.85, phase: 0.4, speed: 0.28, pins: 7, palette: 'sapphire' },
  { id: 'c2', label: 'FPGA', sub: 'XC7A', kind: 'bga', x: 24, y: -40, z: -240, size: 168, rx: 22, ry: -18, rz: -20, blur: 5.5, opacity: 0.88, phase: 1.7, speed: 0.24, pins: 0, palette: 'cobalt' },
  { id: 'c3', label: 'NPU', sub: 'INT8', kind: 'die', x: 44, y: 34, z: -250, size: 162, rx: -18, ry: -24, rz: 14, blur: 6, opacity: 0.86, phase: 3.1, speed: 0.26, pins: 0, palette: 'cerulean' },
  { id: 'c4', label: 'SRAM', sub: '16MB', kind: 'soic', x: -39, y: 38, z: -230, size: 148, rx: -20, ry: 20, rz: 17, blur: 5.8, opacity: 0.86, phase: 4.6, speed: 0.27, pins: 6, palette: 'aqua' },

  // Razor-crisp focal plane layer framing the center bezel
  { id: 'c5', label: 'STM32', sub: 'H743', kind: 'qfp', x: -31, y: -12, z: -60, size: 132, rx: 14, ry: 24, rz: -12, blur: 0, opacity: 0.98, phase: 0.9, speed: 0.34, pins: 6, palette: 'cobalt' },
  { id: 'c6', label: 'DSP', sub: 'ADC-24', kind: 'qfn', x: 33, y: -8, z: -45, size: 138, rx: -12, ry: -26, rz: 9, blur: 0, opacity: 0.98, phase: 2.3, speed: 0.32, pins: 5, palette: 'sapphire' },
  { id: 'c7', label: 'LoRa', sub: 'SX1262', kind: 'rf', x: 24, y: 24, z: -30, size: 126, rx: 10, ry: -18, rz: -14, blur: 0, opacity: 0.98, phase: 3.8, speed: 0.36, pins: 5, palette: 'cerulean' },
  { id: 'c8', label: 'ASIC', sub: '5nm', kind: 'die', x: -24, y: 24, z: -50, size: 122, rx: -14, ry: 22, rz: 12, blur: 0, opacity: 0.97, phase: 5.1, speed: 0.31, pins: 0, palette: 'aqua' },

  // Near foreground shallow-DOF bokeh layer
  { id: 'c9', label: 'PLL', sub: '2.4GHz', kind: 'qfn', x: -44, y: 12, z: 75, size: 118, rx: 12, ry: 30, rz: -16, blur: 4, opacity: 0.92, phase: 1.3, speed: 0.4, pins: 4, palette: 'sapphire' },
  { id: 'c10', label: 'PMIC', sub: '3V3', kind: 'soic', x: 45, y: -22, z: 85, size: 116, rx: 16, ry: -28, rz: -12, blur: 4.5, opacity: 0.91, phase: 4.1, speed: 0.38, pins: 4, palette: 'cobalt' },
];

const PALETTES = {
  sapphire: {
    top: '#08207C',
    mid: '#0C3EC8',
    light: '#35B6FF',
    sheen: '#99F4EE',
    pin: '#D9E8FF',
    text: '#F7FEE6',
    sub: '#B8ECFF',
  },
  cobalt: {
    top: '#0B2F8F',
    mid: '#1470F8',
    light: '#52C8FF',
    sheen: '#B4F8EE',
    pin: '#E2EEFF',
    text: '#FFFFFF',
    sub: '#C8F1FF',
  },
  cerulean: {
    top: '#0A3B8C',
    mid: '#1D82F6',
    light: '#64D2FF',
    sheen: '#DCFCE7',
    pin: '#E0F2FE',
    text: '#FFFFFF',
    sub: '#D0F5FF',
  },
  aqua: {
    top: '#0B3E78',
    mid: '#0E78C8',
    light: '#56E0E8',
    sheen: '#F4FDE2',
    pin: '#E0FAFF',
    text: '#F9FFF0',
    sub: '#CCF9F5',
  },
};

function ChipSVG({ chip }) {
  const pal = PALETTES[chip.palette] || PALETTES.cobalt;
  const s = chip.size;
  const pad = 16;
  const box = s - pad * 2;
  const gradId = `p3d-${chip.id}`;
  const pinCount = chip.pins;

  const sidePins = (side) => {
    if (!pinCount) return null;
    const step = box / (pinCount + 1);
    return Array.from({ length: pinCount }).map((_, i) => {
      const pos = pad + step * (i + 1);
      if (side === 't') return <rect key={`t${i}`} x={pos - 2.2} y={2} width={4.4} height={pad - 1} rx={1.2} fill={pal.pin} fillOpacity="0.92" />;
      if (side === 'b') return <rect key={`b${i}`} x={pos - 2.2} y={s - pad - 1} width={4.4} height={pad - 1} rx={1.2} fill={pal.pin} fillOpacity="0.92" />;
      if (side === 'l') return <rect key={`l${i}`} x={2} y={pos - 2.2} width={pad - 1} height={4.4} rx={1.2} fill={pal.pin} fillOpacity="0.92" />;
      return <rect key={`r${i}`} x={s - pad - 1} y={pos - 2.2} width={pad - 1} height={4.4} rx={1.2} fill={pal.pin} fillOpacity="0.92" />;
    });
  };

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="46%" stopColor={pal.mid} />
          <stop offset="78%" stopColor={pal.light} />
          <stop offset="100%" stopColor={pal.sheen} />
        </linearGradient>
      </defs>

      {(chip.kind === 'qfp' || chip.kind === 'qfn') && (
        <>
          {sidePins('t')}
          {sidePins('b')}
          {sidePins('l')}
          {sidePins('r')}
        </>
      )}
      {chip.kind === 'soic' && (
        <>
          {sidePins('l')}
          {sidePins('r')}
        </>
      )}

      {/* Package shell */}
      <rect
        x={pad}
        y={pad}
        width={box}
        height={box}
        rx={chip.kind === 'bga' ? 14 : 9}
        fill={`url(#${gradId})`}
        stroke="rgba(255,255,255,0.62)"
        strokeWidth="1.2"
      />

      {/* Inner die / package detail */}
      {chip.kind === 'bga' ? (
        <>
          <rect
            x={pad + 10}
            y={pad + 10}
            width={box - 20}
            height={box - 20}
            rx={8}
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <circle cx={pad + 18} cy={pad + 18} r="2.4" fill="#FFFFFF" />
          <circle cx={s - pad - 18} cy={pad + 18} r="2.4" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx={pad + 18} cy={s - pad - 18} r="2.4" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx={s - pad - 18} cy={s - pad - 18} r="2.4" fill="#FFFFFF" fillOpacity="0.8" />
        </>
      ) : chip.kind === 'die' ? (
        <>
          <rect
            x={pad + 10}
            y={pad + 10}
            width={box - 20}
            height={box - 20}
            rx={5}
            fill="rgba(8,32,124,0.22)"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <line x1={pad + 10} y1={s / 2} x2={s - pad - 10} y2={s / 2} stroke="rgba(255,255,255,0.24)" />
          <line x1={s / 2} y1={pad + 10} x2={s / 2} y2={s - pad - 10} stroke="rgba(255,255,255,0.24)" />
        </>
      ) : chip.kind === 'rf' ? (
        <>
          <rect
            x={pad + 8}
            y={pad + 8}
            width={box - 16}
            height={box - 16}
            rx={6}
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <path
            d={`M${pad + 16} ${pad + 18} h14 v5 h-10 v5 h10`}
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.4"
            fill="none"
          />
        </>
      ) : (
        <rect
          x={pad + 8}
          y={pad + 8}
          width={box - 16}
          height={box - 16}
          rx={6}
          fill="rgba(255,255,255,0.09)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
        />
      )}

      {/* Pin-1 orientation marker */}
      <circle cx={pad + 14} cy={pad + 14} r="2.6" fill="#FFFFFF" fillOpacity="0.9" />

      <text
        x="50%"
        y="48%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={pal.text}
        fontSize={Math.max(11, Math.round(s * 0.13))}
        fontWeight="700"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        letterSpacing="0.06em"
      >
        {chip.label}
      </text>
      <text
        x="50%"
        y="64%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={pal.sub}
        fontSize={Math.max(8, Math.round(s * 0.088))}
        fontWeight="500"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        letterSpacing="0.08em"
      >
        {chip.sub}
      </text>
    </svg>
  );
}

const AlmondEye = ({ revealed }) => (
  <svg width="20" height="15" viewBox="0 0 20 16" fill="none" aria-hidden="true" className="shrink-0">
    <path
      d="M1.1 8C3.35 4.05 6.65 2.1 10 2.1C13.35 2.1 16.65 4.05 18.9 8C16.65 11.95 13.35 13.9 10 13.9C6.65 13.9 3.35 11.95 1.1 8Z"
      fill="#111827"
    />
    <circle cx="10" cy="8" r="3.15" fill="#FFFFFF" />
    <circle cx="10" cy="8" r="1.45" fill="#111827" />
    {revealed && <path d="M3.2 13.6L16.8 2.4" stroke="#111827" strokeWidth="1.9" strokeLinecap="round" />}
  </svg>
);

function FloatingChips3DStage({ pointerRef, surgeRef, interactiveLight }) {
  const chipRefs = React.useRef([]);

  React.useEffect(() => {
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const cam = { x: 0, y: 0 };
    let surgeVel = 0;
    let surgeOffset = 0;
    let rafId = 0;
    const startTime = performance.now();

    const animate = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;

      const targetX = interactiveLight && !reducedMotion ? pointerRef.current.x * 36 : 0;
      const targetY = interactiveLight && !reducedMotion ? pointerRef.current.y * 26 : 0;
      cam.x += (targetX - cam.x) * 0.04;
      cam.y += (targetY - cam.y) * 0.04;

      if (surgeRef.current > 0) {
        surgeVel += surgeRef.current * 45;
        surgeRef.current = 0;
      }
      surgeOffset += surgeVel;
      surgeVel *= 0.88;
      surgeOffset *= 0.92;

      CHIPS_3D.forEach((chip, i) => {
        const el = chipRefs.current[i];
        if (!el) return;

        const depthFactor = Math.max(0.35, 1 + chip.z / 380);
        const dx = Math.sin(t * chip.speed + chip.phase) * 18;
        const dy = Math.cos(t * (chip.speed * 0.86) + chip.phase * 1.25) * 14;
        const dz = Math.sin(t * 0.35 + chip.phase) * 26 + surgeOffset * depthFactor;

        const rx = chip.rx + Math.sin(t * 0.42 + chip.phase) * 7;
        const ry = chip.ry + Math.cos(t * 0.36 + chip.phase * 1.1) * 9;
        const rz = chip.rz + Math.sin(t * 0.25 + chip.phase * 0.8) * 5;

        const px = -cam.x * depthFactor + dx;
        const py = -cam.y * depthFactor + dy;

        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${dz.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [interactiveLight, pointerRef, surgeRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '1100px' }}
    >
      {CHIPS_3D.map((chip, i) => (
        <div
          key={chip.id}
          ref={(el) => {
            chipRefs.current[i] = el;
          }}
          style={{
            position: 'absolute',
            left: `${50 + chip.x}%`,
            top: `${50 + chip.y}%`,
            opacity: chip.opacity,
            filter: chip.blur
              ? `blur(${chip.blur}px) drop-shadow(0 24px 36px rgba(8, 32, 124, 0.24))`
              : 'drop-shadow(0 26px 40px rgba(8, 32, 124, 0.28))',
            willChange: 'transform',
            transformStyle: 'preserve-3d',
          }}
        >
          <ChipSVG chip={chip} />
        </div>
      ))}
    </div>
  );
}

export const VertexRefractiveLogin = React.forwardRef(function VertexRefractiveLogin(
  {
    className,
    style,
    asChild = false,
    size = 'default',
    brandName = 'ECE HACKATHON',
    title = 'Team Login',
    subtitle = 'Sign in with your organizer-issued Team ID and password.',
    identifierLabel = 'Team ID',
    identifierPlaceholder = 'e.g. TEAM001',
    identifierType = 'text',
    identifierAutoComplete = 'username',
    defaultEmail = '',
    defaultPassword = '',
    submitLabel = 'Login',
    showForgotPassword = false,
    forgotPasswordLabel = 'Forgot password?',
    forgotPasswordHref = '#',
    trayPrompt = 'Are you an organizer?',
    trayActionLabel = 'Login here',
    trayActionTo,
    createAccountHref = '#',
    helperText,
    errorMessage = '',
    topSlot = null,
    interactiveLight = true,
    onSignIn,
    ...props
  },
  forwardedRef
) {
  const Comp = asChild ? Slot : 'div';
  const [identifier, setIdentifier] = React.useState(defaultEmail);
  const [password, setPassword] = React.useState(defaultPassword);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [localError, setLocalError] = React.useState('');
  const [lightAngle, setLightAngle] = React.useState({ x: 22, y: 10 });
  const pointerRef = React.useRef({ x: 0, y: 0 });
  const surgeRef = React.useRef(0);
  const bezelRef = React.useRef(null);

  const displayError = errorMessage || localError;
  const widthClass =
    size === 'compact'
      ? 'max-w-[460px]'
      : size === 'wide'
        ? 'max-w-[580px]'
        : 'max-w-[520px]';

  const handlePointerMove = (e) => {
    if (!interactiveLight) return;
    const stageRect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x =
      ((e.clientX - stageRect.left) / Math.max(1, stageRect.width) - 0.5) * 2;
    pointerRef.current.y =
      ((e.clientY - stageRect.top) / Math.max(1, stageRect.height) - 0.5) * 2;

    if (bezelRef.current) {
      const r = bezelRef.current.getBoundingClientRect();
      setLightAngle({
        x: Math.max(0, Math.min(100, ((e.clientX - r.left) / Math.max(1, r.width)) * 100)),
        y: Math.max(0, Math.min(100, ((e.clientY - r.top) / Math.max(1, r.height)) * 100)),
      });
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    setLightAngle({ x: 22, y: 10 });
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLocalError('');
    surgeRef.current = 1;

    if (onSignIn) {
      setIsSubmitting(true);
      try {
        await onSignIn({ email: identifier.trim(), teamId: identifier.trim(), password });
      } catch (err) {
        setLocalError(err instanceof Error ? err.message : 'Unable to sign in.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <Comp
      ref={forwardedRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        background:
          'radial-gradient(95% 85% at 52% 48%, #F6F8FC 0%, #E9EFF8 58%, #DCE5F3 100%)',
        ...style,
      }}
      className={cn(
        'relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4 sm:p-6 antialiased',
        className
      )}
      {...props}
    >
      {/* Continuous 60fps 3D Floating ECE Silicon Chips */}
      <FloatingChips3DStage
        pointerRef={pointerRef}
        surgeRef={surgeRef}
        interactiveLight={interactiveLight}
      />

      {/* Subtle Optical Edge Framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(125% 105% at 50% 50%, transparent 60%, rgba(191, 206, 228, 0.38) 100%)',
        }}
      />

      <div className={cn('relative z-10 flex w-full flex-col items-center gap-3', widthClass)}>
        {topSlot && <div className="w-full">{topSlot}</div>}

        {/* Enlarged Double-Bezel Refractive Glass Housing */}
        <div
          ref={bezelRef}
          className="relative w-full overflow-hidden rounded-[32px] border-[1.5px] border-black p-[8px] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.28)] backdrop-blur-[28px] backdrop-saturate-[190%] backdrop-brightness-105"
          style={{
            background:
              'linear-gradient(165deg, rgba(255, 255, 255, 0.72) 0%, rgba(240, 246, 255, 0.62) 55%, rgba(230, 240, 254, 0.70) 100%)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              padding: '1px',
              background: `radial-gradient(320px circle at ${lightAngle.x}% ${lightAngle.y}%, rgba(255,255,255,1.0), rgba(255,255,255,0.78) 44%, rgba(15,23,42,0.14) 100%)`,
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
            className="pointer-events-none absolute inset-0 rounded-[32px]"
          />

          {/* Spacious Inner Chamber */}
          <div
            className="relative rounded-[24px] border border-slate-900/[0.07] px-8 pb-8 pt-9 sm:px-10 sm:pt-10 backdrop-blur-xl"
            style={{
              backgroundColor: 'rgba(244, 246, 250, 0.92)',
              backgroundImage:
                'linear-gradient(175deg, rgba(255, 255, 255, 0.94) 0%, rgba(245, 247, 252, 0.88) 52%, rgba(236, 241, 249, 0.92) 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -1px 0 rgba(15, 23, 42, 0.04)',
            }}
          >
            <div className="mb-7 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h1 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0F172A]">
                  {title}
                </h1>
                <p className="mt-2 text-[14px] leading-[1.45] text-[#64748B]">
                  {subtitle}
                </p>
              </div>

              {brandName ? (
                <span className="shrink-0 pt-1 text-right font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F172A]/85 select-none">
                  {brandName}
                </span>
              ) : null}
            </div>

            {displayError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{displayError}</span>
              </div>
            )}

            <form onSubmit={handleSignIn} noValidate>
              <div className="space-y-2.5">
                <label className="group relative flex h-[50px] w-full cursor-text items-center rounded-[12px] border border-slate-200/95 bg-white px-4 shadow-[inset_0_1px_0_#FFFFFF,inset_0_-1px_0_rgba(15,23,42,0.05)] transition-colors focus-within:border-[#146EF5]">
                  <span className="w-[88px] shrink-0 text-[13.5px] font-normal text-[#64748B] select-none">
                    {identifierLabel}
                  </span>
                  <input
                    type={identifierType}
                    name="identifier"
                    autoComplete={identifierAutoComplete}
                    autoCapitalize="characters"
                    spellCheck={false}
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (localError) setLocalError('');
                    }}
                    placeholder={identifierPlaceholder}
                    className="prism-input min-w-0 flex-1 bg-white text-[14.5px] font-semibold text-[#0F172A] caret-[#0F172A] placeholder:font-normal placeholder:text-[#94A3B8] focus:outline-none"
                  />
                </label>

                <label className="group relative flex h-[50px] w-full cursor-text items-center rounded-[12px] border border-slate-200/95 bg-white px-4 shadow-[inset_0_1px_0_#FFFFFF,inset_0_-1px_0_rgba(15,23,42,0.05)] transition-colors focus-within:border-[#146EF5]">
                  <span className="w-[88px] shrink-0 text-[13.5px] font-normal text-[#64748B] select-none">
                    Password
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (localError) setLocalError('');
                    }}
                    placeholder="Enter password"
                    className="prism-input min-w-0 flex-1 bg-white text-[14.5px] font-semibold text-[#0F172A] caret-[#0F172A] placeholder:font-normal placeholder:text-[#94A3B8] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowPassword((prev) => !prev);
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="ml-2 inline-flex size-7 shrink-0 items-center justify-center rounded-md opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146EF5] cursor-pointer"
                  >
                    <AlmondEye revealed={showPassword} />
                  </button>
                </label>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                {showForgotPassword ? (
                  <a
                    href={forgotPasswordHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-medium text-[#146EF5] transition-colors hover:text-[#0B53C6]"
                  >
                    {forgotPasswordLabel}
                  </a>
                ) : (
                  <span className="text-[12.5px] leading-tight text-[#64748B]">
                    {helperText || 'Organizer-issued credentials only.'}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    backgroundImage: 'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255, 255, 255, 0.38), inset 0 -1px 0 rgba(4, 24, 82, 0.35)',
                  }}
                  className="inline-flex h-[44px] min-w-[128px] shrink-0 items-center justify-center rounded-[11px] bg-[#146EF5] px-7 text-[14px] font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-110 active:translate-y-[0.5px] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146EF5] cursor-pointer"
                >
                  {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : submitLabel}
                </button>
              </div>
            </form>
          </div>

          {/* Translucent Frosted Bottom Tray */}
          <div className="flex items-center justify-center gap-1.5 px-4 pb-3 pt-3.5 text-[13.5px]">
            <span className="text-[#475569]">{trayPrompt}</span>
            {trayActionTo ? (
              <Link
                to={trayActionTo}
                className="font-semibold text-[#0F172A] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146EF5] rounded-sm"
              >
                {trayActionLabel}
              </Link>
            ) : (
              <a
                href={createAccountHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F172A] transition-opacity hover:opacity-75 rounded-sm"
              >
                {trayActionLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </Comp>
  );
});

VertexRefractiveLogin.displayName = 'VertexRefractiveLogin';
export default VertexRefractiveLogin;

