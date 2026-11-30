import React, { useRef, useEffect, useState } from 'react';
import { X, Download, Ticket, Sparkles } from 'lucide-react';
import './MovieTicketModal.css';

export default function MovieTicketModal({ movie, onClose }) {
  const canvasRef = useRef(null);
  const [downloadUrl, setDownloadUrl] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !movie) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Background using Linear & Radial Gradients (as taught in HTML5.pptx slide 27)
    const bgGradient = ctx.createLinearGradient(0, 0, width, height);
    bgGradient.addColorStop(0, '#13131f');
    bgGradient.addColorStop(0.5, '#1e1633');
    bgGradient.addColorStop(1, '#0e0b17');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // Radial gradient glow on top-right
    const radialGlow = ctx.createRadialGradient(width - 80, 80, 10, width - 80, 80, 160);
    radialGlow.addColorStop(0, 'rgba(139, 92, 246, 0.45)');
    radialGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = radialGlow;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Ticket Border with Rounded Corners
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // 3. Draw Ticket Perforation Arcs (Black-bordered cutouts as in HTML5.pptx slide 26)
    const notchY1 = 80;
    const notchY2 = height - 80;
    const notchRadius = 14;

    ctx.fillStyle = '#07070a'; // match page bg for cutout look
    ctx.beginPath();
    ctx.arc(10, notchY1, notchRadius, 0, Math.PI * 2);
    ctx.arc(10, notchY2, notchRadius, 0, Math.PI * 2);
    ctx.arc(width - 10, notchY1, notchRadius, 0, Math.PI * 2);
    ctx.arc(width - 10, notchY2, notchRadius, 0, Math.PI * 2);
    ctx.fill();

    // 4. Perforation Dash Line
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(width - 160, 20);
    ctx.lineTo(width - 160, height - 20);
    ctx.stroke();
    ctx.setLineDash([]); // reset dash

    // 5. Header Brand & Pass Type
    ctx.font = 'bold 16px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#8b5cf6';
    ctx.fillText('🎬 CINESCOPE VIP CINEMA PASS', 30, 45);

    ctx.font = '11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('HTML5 CANVAS GENERATED SOUVENIR TICKET', 30, 65);

    // 6. Movie Title
    ctx.font = 'bold 24px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffffff';
    const displayTitle = movie.title.length > 22 ? `${movie.title.substring(0, 22)}…` : movie.title;
    ctx.fillText(displayTitle, 30, 120);

    // 7. Metadata Details
    ctx.font = '13px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#cbd5e1';
    const year = movie.release_date ? movie.release_date.substring(0, 4) : '2026';
    const rating = movie.vote_average ? `${movie.vote_average.toFixed(1)} / 10 ★` : '9.2 / 10 ★';
    ctx.fillText(`Release: ${year}   |   Audience Score: ${rating}`, 30, 150);

    // 8. Hall & Seat Details
    ctx.fillStyle = 'rgba(139, 92, 246, 0.15)';
    ctx.fillRect(30, 175, 260, 40);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
    ctx.strokeRect(30, 175, 260, 40);

    ctx.font = 'bold 12px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#c4b5fd';
    ctx.fillText('THEATER: IMAX 4K LASER   |   SEAT: D-12 (VIP)', 42, 200);

    // 9. Simulated Barcode on the right stub
    ctx.font = 'bold 12px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('ADMIT ONE', width - 135, 60);

    ctx.font = '10px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(year, width - 135, 80);

    // Barcode vertical lines
    const startX = width - 140;
    const barHeight = 80;
    ctx.fillStyle = '#ffffff';
    for (let x = 0; x < 110; x += 4) {
      const barWidth = (x % 3 === 0) ? 2.5 : 1;
      ctx.fillRect(startX + x, 110, barWidth, barHeight);
    }

    ctx.font = '9px monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`CS-${movie.id}-VIP`, startX + 15, 210);

    // Set download URL
    setDownloadUrl(canvas.toDataURL('image/png'));
  }, [movie]);

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="ticket-modal animate-slideup" onClick={(e) => e.stopPropagation()}>
        <div className="ticket-modal__header">
          <div className="ticket-modal__header-title">
            <Ticket size={20} className="ticket-modal__icon" />
            <span>VIP Cinema Pass (HTML5 Canvas Souvenir)</span>
          </div>
          <button className="ticket-modal__close" onClick={onClose} aria-label="Close ticket">
            <X size={18} />
          </button>
        </div>

        <p className="ticket-modal__sub">
          Generated in real-time in your browser via the <strong>HTML5 &lt;canvas&gt; 2D Context API</strong> with gradient fills, arc perforations, and typography.
        </p>

        {/* HTML5 Canvas Element */}
        <div className="ticket-modal__canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={640}
            height={260}
            className="ticket-modal__canvas"
          />
        </div>

        <div className="ticket-modal__footer">
          {downloadUrl && (
            <a
              href={downloadUrl}
              download={`${movie.title.replace(/\s+/g, '_')}_CinePass.png`}
              className="btn btn-primary btn-sm"
            >
              <Download size={15} /> Download Souvenir Pass (.PNG)
            </a>
          )}
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
