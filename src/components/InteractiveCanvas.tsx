import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
}

export const InteractiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false, rx: 0, ry: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Initialize 3D particles
    const particleCount = 80;
    const particles: Particle[] = [];
    const fov = 200; // Field of view / perspective depth

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 300,
        z: (Math.random() - 0.5) * 300,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        vz: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 1.5 + 1,
      });
    }

    const rotateX = (p: Particle, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = p.y * cos - p.z * sin;
      const z1 = p.z * cos + p.y * sin;
      p.y = y1;
      p.z = z1;
    };

    const rotateY = (p: Particle, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = p.x * cos - p.z * sin;
      const z1 = p.z * cos + p.x * sin;
      p.x = x1;
      p.z = z1;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Mouse drag rotation speed adjustments
      let angleY = 0.002;
      let angleX = 0.001;

      if (mouseRef.current.active) {
        // Shift rotation based on cursor location relative to center
        angleY = (mouseRef.current.rx - centerX) * 0.00002;
        angleX = (mouseRef.current.ry - centerY) * 0.00002;
      }

      const projected: { x: number; y: number; scale: number; opacity: number }[] = [];

      // Update positions and project to 2D
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        
        rotateY(p, angleY);
        rotateX(p, angleX);

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Boundaries check
        if (Math.abs(p.x) > 180) p.vx *= -1;
        if (Math.abs(p.y) > 180) p.vy *= -1;
        if (Math.abs(p.z) > 180) p.vz *= -1;

        // Projecting formulas (3D -> 2D)
        const depth = p.z + 350; // Camera offset
        if (depth <= 0) continue;

        const scale = fov / depth;
        const x2d = centerX + p.x * scale;
        const y2d = centerY + p.y * scale;

        // Mouse attraction physics
        let opacity = Math.min(1, scale * 1.5);
        
        if (mouseRef.current.active) {
          const dx = mouseRef.current.rx - x2d;
          const dy = mouseRef.current.ry - y2d;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            // Draw connecting web to mouse
            ctx.beginPath();
            ctx.moveTo(x2d, y2d);
            ctx.lineTo(mouseRef.current.rx, mouseRef.current.ry);
            ctx.strokeStyle = `rgba(0, 245, 195, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        projected.push({ x: x2d, y: y2d, scale, opacity });
      }

      // Draw Proximity Connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < 75) {
            const alpha = (1 - dist / 75) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Mint to lavender transition line
            const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            grad.addColorStop(0, `rgba(0, 245, 195, ${alpha})`);
            grad.addColorStop(1, `rgba(194, 164, 255, ${alpha})`);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.scale * 1.8), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 245, 195, ${p.opacity * 0.85})`;
        ctx.fill();
        
        // Inner core glow detail
        if (p.scale > 0.8) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.scale * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Mouse Tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        active: true,
        rx: e.clientX - rect.left,
        ry: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full bg-transparent cursor-pointer block"
      style={{ filter: 'drop-shadow(0 0 15px rgba(0, 245, 195, 0.15))' }}
    />
  );
};
