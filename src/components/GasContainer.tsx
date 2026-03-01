import React, { useEffect, useRef } from 'react';

interface GasContainerProps {
  volume: number; // 10 to 100
  temperature: number; // 100 to 1000
  moles: number; // 0.1 to 5
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export const GasContainer: React.FC<GasContainerProps> = ({ volume, temperature, moles }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);

  // Use refs for props to avoid restarting animation loop
  const volumeRef = useRef(volume);
  const temperatureRef = useRef(temperature);
  const molesRef = useRef(moles);

  useEffect(() => {
    volumeRef.current = volume;
    temperatureRef.current = temperature;
    molesRef.current = moles;
  }, [volume, temperature, moles]);

  // Constants for drawing
  const CYLINDER_WIDTH = 200;
  const CYLINDER_MAX_HEIGHT = 300;
  const CYLINDER_X = 50;
  const CYLINDER_BOTTOM_Y = 350;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Animation loop
    const render = () => {
      // Get current values from refs
      const currentVolume = volumeRef.current;
      const currentTemperature = temperatureRef.current;
      const currentMoles = molesRef.current;

      const numParticles = Math.floor(currentMoles * 100);
      const currentParticles = particlesRef.current;
      
      const currentPistonHeight = (currentVolume / 100) * CYLINDER_MAX_HEIGHT;
      const currentPistonY = CYLINDER_BOTTOM_Y - currentPistonHeight;

      // Adjust particle count dynamically
      if (currentParticles.length < numParticles) {
        const toAdd = numParticles - currentParticles.length;
        for (let i = 0; i < toAdd; i++) {
          currentParticles.push({
            x: CYLINDER_X + Math.random() * CYLINDER_WIDTH,
            y: currentPistonY + Math.random() * currentPistonHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            radius: 3,
            color: `hsl(${Math.random() * 60 + 180}, 80%, 60%)`, // Blueish
          });
        }
      } else if (currentParticles.length > numParticles) {
        currentParticles.splice(numParticles);
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw cylinder
      ctx.strokeStyle = '#334155'; // slate-700
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(CYLINDER_X, CYLINDER_BOTTOM_Y - CYLINDER_MAX_HEIGHT - 20);
      ctx.lineTo(CYLINDER_X, CYLINDER_BOTTOM_Y);
      ctx.lineTo(CYLINDER_X + CYLINDER_WIDTH, CYLINDER_BOTTOM_Y);
      ctx.lineTo(CYLINDER_X + CYLINDER_WIDTH, CYLINDER_BOTTOM_Y - CYLINDER_MAX_HEIGHT - 20);
      ctx.stroke();

      // Draw piston
      ctx.fillStyle = '#94a3b8'; // slate-400
      ctx.fillRect(CYLINDER_X + 2, currentPistonY - 20, CYLINDER_WIDTH - 4, 20);
      
      // Draw piston rod
      ctx.fillStyle = '#cbd5e1'; // slate-300
      ctx.fillRect(CYLINDER_X + CYLINDER_WIDTH / 2 - 5, 0, 10, currentPistonY - 20);

      // Update and draw particles
      const speedMultiplier = Math.sqrt(currentTemperature / 300) * 2; // Base speed at 300K

      ctx.fillStyle = '#3b82f6'; // blue-500
      
      currentParticles.forEach(p => {
        // Normalize velocity vector and apply speed multiplier
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed === 0) {
          p.vx = 1; p.vy = 1;
        }
        const targetVx = (p.vx / speed) * speedMultiplier;
        const targetVy = (p.vy / speed) * speedMultiplier;
        
        // Smoothly adjust speed
        p.vx += (targetVx - p.vx) * 0.1;
        p.vy += (targetVy - p.vy) * 0.1;

        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x - p.radius < CYLINDER_X) {
          p.x = CYLINDER_X + p.radius;
          p.vx *= -1;
        } else if (p.x + p.radius > CYLINDER_X + CYLINDER_WIDTH) {
          p.x = CYLINDER_X + CYLINDER_WIDTH - p.radius;
          p.vx *= -1;
        }

        if (p.y - p.radius < currentPistonY) {
          p.y = currentPistonY + p.radius;
          p.vy *= -1;
        } else if (p.y + p.radius > CYLINDER_BOTTOM_Y) {
          p.y = CYLINDER_BOTTOM_Y - p.radius;
          p.vy *= -1;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, []); // Empty dependency array means this effect runs once

  return (
    <div className="flex justify-center items-center bg-slate-50 rounded-2xl p-4 shadow-inner border border-slate-200">
      <canvas
        ref={canvasRef}
        width={300}
        height={400}
        className="max-w-full h-auto"
      />
    </div>
  );
};
