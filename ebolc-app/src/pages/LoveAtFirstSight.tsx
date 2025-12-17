import { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import '../assets/styles/LoveAtFirstSight.css';
import kissingPhoto from '../assets/img/kissing_photo.jpg';
import heartBackground from '../assets/img/heart_background.jpg';
import pinkPenis from '../assets/img/penis-icon-100.png';

export default function LoveAtFirstSight() {
  const [images, setImages] = useState(() => {
    // Initialize 20 images with random positions and rotations
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * (window.innerWidth - 20),
      y: Math.random() * (window.innerHeight - 20),
      rotation: Math.random() * 360,
      dx: (Math.random() - 0.5) * 2, // Random direction normalized
      dy: (Math.random() - 0.5) * 2,
    }));
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setImages(prevImages =>
        prevImages.map(img => {
          // Generate new random direction each ms
          const angle = Math.random() * 2 * Math.PI;
          const newX = img.x + Math.cos(angle) * 2;
          const newY = img.y + Math.sin(angle) * 2;

          // Keep within bounds
          const boundedX = Math.max(0, Math.min(window.innerWidth - 20, newX));
          const boundedY = Math.max(0, Math.min(window.innerHeight - 20, newY));

          return {
            ...img,
            x: boundedX,
            y: boundedY,
            rotation: img.rotation + 1, // Rotate 1 degrees clockwise
          };
        })
      );
    }, 10); // Every 1ms

    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout
      navbar={true}
      mainStyle={{
        backgroundImage: `url(${heartBackground})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '400px 400px',
        minHeight: '100vh',
      }}
      containerStyle={{}}
    >
      {/* Floating pink penis images */}
      {images.map(img => (
        <img
          key={img.id}
          src={pinkPenis}
          alt=""
          style={{
            position: 'fixed',
            left: img.x,
            top: img.y,
            width: 60,
            height: 60,
            transform: `rotate(${img.rotation}deg)`,
            pointerEvents: 'none',
            zIndex: 1000,
          }}
        />
      ))}

      <div className="flex flex-col justify-center items-center p-8 bg-color-main-overlay">
        <h1 className="text-6xl font-serif font-extrabold text-[#f542d4] mb-4 text-center love-title">
          Love at First Site
        </h1>
        <p className="text-xl font-sans font-bold text-[#b832a8] mb-8 text-center leading-relaxed">
          In the vast digital landscape of code and commits, two boys discovered something
          extraordinary. What started as a simple pull request blossomed into late-night
          debugging sessions, shared inside jokes about semicolons, and finally, a love that
          compiled perfectly on the first try. This is their story—a tale of romance found
          not in the stars, but in the servers.
        </p>
        <img
          src={kissingPhoto}
          alt="Two boys in love"
          className="max-w-125 w-full h-auto rounded-2xl love-photo"
        />
      </div>
    </MainLayout>
  );
}
