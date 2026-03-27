'use client';

import { useEffect, useRef } from 'react';

export default function RainEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      type: 'char' | 'shape';
      char?: string;
      shapeType?: 'circle' | 'square';
    }> = [];

    let width = window.innerWidth;
    let height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?';
    const shapes = ['circle', 'square'];

    const initParticles = () => {
      const count = Math.floor(width * height / 3000); // more dense (was /5000)
      for (let i = 0; i < count; i++) {
        const type = Math.random() > 0.6 ? 'shape' : 'char';
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 20 + 10, // larger: 10–30px (was 6–18)
          speedY: Math.random() * 2.5 + 1, // faster: 1–3.5 (was 0.5–2)
          type: type,
          char: type === 'char' ? chars[Math.floor(Math.random() * chars.length)] : undefined,
          shapeType: type === 'shape' ? (Math.random() > 0.5 ? 'circle' : 'square') : undefined,
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const primaryColor = isDark ? 'rgba(59, 130, 246, 0.7)' : 'rgba(37, 99, 235, 0.6)';
      const secondaryColor = isDark ? 'rgba(139, 92, 246, 0.7)' : 'rgba(79, 70, 229, 0.6)';
      const textColor = isDark ? 'rgba(209, 213, 219, 0.8)' : 'rgba(75, 85, 99, 0.7)';

      particles.forEach(p => {
        if (p.type === 'char') {
          ctx.font = `${p.size}px monospace`;
          ctx.fillStyle = textColor;
          ctx.fillText(p.char!, p.x, p.y);
        } else {
          ctx.beginPath();
          if (p.shapeType === 'circle') {
            ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fillStyle = Math.random() > 0.5 ? primaryColor : secondaryColor;
            ctx.fill();
          } else {
            ctx.fillStyle = Math.random() > 0.5 ? primaryColor : secondaryColor;
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
          }
        }
        p.y += p.speedY;
        if (p.y > height + p.size) {
          p.y = -p.size;
          p.x = Math.random() * width;
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      particles = [];
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  );
}