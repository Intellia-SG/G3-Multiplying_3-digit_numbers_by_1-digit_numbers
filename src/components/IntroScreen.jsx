import React from 'react';
import { motion } from 'framer-motion';

export default function IntroScreen({ onStart }) {
  return (
    <div className="intro-screen">
      <motion.div 
        className="intro-badge"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>🌍</span> Grade 3 Multiplication
      </motion.div>

      <motion.h1 
        className="intro-title"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        Multiply & Explore
      </motion.h1>

      <motion.p 
        className="intro-subtitle"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Let's multiply 3-digit by 1-digit numbers!
      </motion.p>

      <motion.p 
        className="intro-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Join Orbit on a world tour! Learn to multiply numbers
        by packing cookies, building toys, and making origami.
      </motion.p>

      <motion.div 
        className="intro-journey-map"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="intro-journey-step">
          <span className="intro-journey-icon">🔍</span>
          <span className="intro-journey-label">Wonder</span>
        </div>
        <span className="intro-journey-arrow">→</span>
        <div className="intro-journey-step">
          <span className="intro-journey-icon">📖</span>
          <span className="intro-journey-label">Story</span>
        </div>
        <span className="intro-journey-arrow">→</span>
        <div className="intro-journey-step">
          <span className="intro-journey-icon">🧪</span>
          <span className="intro-journey-label">Simulate</span>
        </div>
        <span className="intro-journey-arrow">→</span>
        <div className="intro-journey-step">
          <span className="intro-journey-icon">🎮</span>
          <span className="intro-journey-label">Play</span>
        </div>
        <span className="intro-journey-arrow">→</span>
        <div className="intro-journey-step">
          <span className="intro-journey-icon">📓</span>
          <span className="intro-journey-label">Reflect</span>
        </div>
      </motion.div>

      <motion.button 
        className="btn btn-primary btn-lg"
        onClick={onStart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Start Journey 🚀
      </motion.button>
    </div>
  );
}
