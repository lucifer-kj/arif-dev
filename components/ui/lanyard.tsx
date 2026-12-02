'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

export interface LanyardProps {
  cardColor?: string;
  strapColor?: string;
  className?: string;
  style?: CSSProperties;
}

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

export function Lanyard({
  cardColor = '#111111',
  strapColor = '#D9541E',
  className = '',
  style,
}: LanyardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-pan-y';
    canvas.style.touchAction = 'pan-y';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number = 0;
    let isVisible = true;
    let isDragging = false;
    let dragPos = { x: 0, y: 0 };
    let badgePos = { x: 0, y: 0 };
    let velocity = { x: 0, y: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = container.clientWidth * dpr;
      canvas.height = container.clientHeight * dpr;
      ctx.scale(dpr, dpr);
      badgePos = {
        x: container.clientWidth / 2,
        y: container.clientHeight * 0.45,
      };
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      if (Math.hypot(clickX - badgePos.x, clickY - badgePos.y) < 140) {
        isDragging = true;
        dragPos = { x: clickX, y: clickY };
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const rect = canvas.getBoundingClientRect();
      dragPos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const anchorPt = {
      get x() {
        return container.clientWidth / 2;
      },
      y: 0,
    };

    const avatarImg = typeof window !== 'undefined' ? new window.Image() : null;
    if (avatarImg) {
      avatarImg.src = '/arif.jpg';
    }

    const loop = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      ctx.clearRect(0, 0, cw, ch);

      const targetX = isDragging ? dragPos.x : cw / 2;
      const targetY = isDragging ? dragPos.y : ch * 0.45;

      // Spring physics toward target
      const k = 0.08;
      const d = 0.86;
      velocity.x = (velocity.x + (targetX - badgePos.x) * k) * d;
      velocity.y = (velocity.y + (targetY - badgePos.y) * k) * d;
      badgePos.x += velocity.x;
      badgePos.y += velocity.y;

      // Draw dual lanyard cords from anchor (top center) to badge top
      ctx.strokeStyle = strapColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(anchorPt.x - 14, anchorPt.y);
      ctx.quadraticCurveTo(
        anchorPt.x - 20,
        badgePos.y * 0.4,
        badgePos.x - 14,
        badgePos.y - 120
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(anchorPt.x + 14, anchorPt.y);
      ctx.quadraticCurveTo(
        anchorPt.x + 20,
        badgePos.y * 0.4,
        badgePos.x + 14,
        badgePos.y - 120
      );
      ctx.stroke();

      // Draw metallic buckle clip
      ctx.fillStyle = '#262626';
      ctx.strokeStyle = '#404040';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(badgePos.x - 22, badgePos.y - 130, 44, 24, 4);
      ctx.fill();
      ctx.stroke();

      // Metal ring
      ctx.strokeStyle = '#D9541E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(badgePos.x, badgePos.y - 105, 10, 0, Math.PI * 2);
      ctx.stroke();

      // Card tilt based on velocity
      const tilt = clamp(velocity.x * 0.02, -0.25, 0.25);

      ctx.save();
      ctx.translate(badgePos.x, badgePos.y);
      ctx.rotate(tilt);

      // Card body with rounded corners & shadow
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 12;

      ctx.fillStyle = cardColor;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-110, -90, 220, 310, 16);
      ctx.fill();
      ctx.stroke();

      ctx.shadowColor = 'transparent';

      // Punched top lanyard slot
      ctx.fillStyle = '#0D0D0D';
      ctx.beginPath();
      ctx.roundRect(-18, -80, 36, 10, 5);
      ctx.fill();

      // Big, prominent portrait image
      const imgX = -85;
      const imgY = -55;
      const imgW = 170;
      const imgH = 195;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 12);
      ctx.clip();

      if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
        // Draw image covering the frame proportionally
        const imgRatio = avatarImg.naturalWidth / avatarImg.naturalHeight;
        const targetRatio = imgW / imgH;
        let sx = 0, sy = 0, sWidth = avatarImg.naturalWidth, sHeight = avatarImg.naturalHeight;

        if (imgRatio > targetRatio) {
          sWidth = avatarImg.naturalHeight * targetRatio;
          sx = (avatarImg.naturalWidth - sWidth) / 2;
        } else {
          sHeight = avatarImg.naturalWidth / targetRatio;
          sy = (avatarImg.naturalHeight - sHeight) / 2;
        }

        ctx.drawImage(avatarImg, sx, sy, sWidth, sHeight, imgX, imgY, imgW, imgH);
      } else {
        ctx.fillStyle = '#1D1D1D';
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('A', 0, 50);
      }
      ctx.restore();

      // Border around portrait
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 12);
      ctx.stroke();

      // Name & Title (clean, centered, prominent)
      ctx.textAlign = 'center';

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Arif Ali', 0, 168);

      ctx.fillStyle = '#D9541E'; // Accent orange
      ctx.font = '600 11.5px sans-serif';
      ctx.letterSpacing = '0.5px';
      ctx.fillText('Web Developer & AI Specialist', 0, 188);

      ctx.textAlign = 'start';
      ctx.restore();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, [strapColor, cardColor]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[480px] select-none ${className}`.trim()}
      style={style}
      aria-label="Interactive 3D ID Badge for Arif with physics drag and swing"
    />
  );
}

export default Lanyard;
