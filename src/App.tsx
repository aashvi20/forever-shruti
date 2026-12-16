
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  ArrowDown,
  Stars,
} from "lucide-react";

import Welcome from "../Welcome";
import PasswordGate from "./PasswordGate";

function getCountdown() {
  const target = new Date(
    "2026-12-20T00:00:00+05:30"
  ).getTime();

  const difference = Math.max(0, target - Date.now());

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),
    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),
    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

const stars = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  delay: (i % 8) * 0.35,
  size: i % 5 === 0 ? 3 : 2,
}));

const floatingHearts = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 11) % 85}%`,
  delay: i * 1.4,
  duration: 11 + (i % 4) * 2,
  size: 16 + (i % 3) * 7,
  direction: i % 2 === 0 ? 1 : -1,
}));

export default function App() {
  const [countdown, setCountdown] = useState(getCountdown());
  const [showWelcome, setShowWelcome] = useState(true);
  const [showPasswordGate, setShowPasswordGate] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    document.getElementById("our-universe")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // First screen: Welcome
  if (showWelcome) {
    return (
      <Welcome
        onEnter={() => {
          setShowWelcome(false);
          setShowPasswordGate(true);
        }}
      />
    );
  }

  // Second screen: Password protection
  if (showPasswordGate) {
    return (
      <PasswordGate
        onUnlock={() => setShowPasswordGate(false)}
      />
    );
  }

  // Main anniversary experience
  return (
    <main className="forever-app">
      <section className="hero">
        {/* Background cosmic glows */}
        <div className="cosmic-glow glow-one" />
        <div className="cosmic-glow glow-two" />

        {/* Animated stars */}
        <div className="stars-layer">
          {stars.map((star) => (
            <motion.span
              key={star.id}
              className="star"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.7, 1],
              }}
              transition={{
                duration: 3 + star.delay,
                repeat: Infinity,
                delay: star.delay,
              }}
            />
          ))}
        </div>

        {/* Floating romantic hearts */}
        <div className="floating-hearts">
          {floatingHearts.map((heart) => (
            <motion.div
              key={heart.id}
              className="floating-heart"
              style={{
                left: heart.left,
                bottom: "-10%",
              }}
              animate={{
                y: ["0vh", "-115vh"],
                x: [
                  0,
                  heart.direction * 22,
                  0,
                ],
                opacity: [0, 0.65, 0],
                rotate: [
                  0,
                  heart.direction * 25,
                  0,
                ],
                scale: [0.7, 1.1, 0.8],
              }}
              transition={{
                duration: heart.duration,
                repeat: Infinity,
                delay: heart.delay,
                ease: "linear",
              }}
            >
              <Heart
                size={heart.size}
                fill="currentColor"
              />
            </motion.div>
          ))}
        </div>

        {/* Top heading */}
        <motion.div
          className="top-label"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <Sparkles size={14} />
          <span>A LITTLE UNIVERSE MADE FOR YOU</span>
          <Sparkles size={14} />
        </motion.div>

        {/* Main hero content */}
        <div className="hero-content">
          {/* Animated heart universe */}
          <motion.div
            className="heart-universe"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              ease: "easeOut",
            }}
          >
            <motion.div
              className="orbit orbit-one"
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="orbit orbit-two"
              animate={{ rotate: -360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="heart-core"
              animate={{
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Heart
                size={54}
                fill="currentColor"
                strokeWidth={1}
              />
            </motion.div>

            <span className="orbit-dot dot-one" />
            <span className="orbit-dot dot-two" />
            <span className="orbit-dot dot-three" />
          </motion.div>

          {/* Personal greeting */}
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            TO MY FAVOURITE PERSON
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
              duration: 1.1,
            }}
          >
            For you, <span>Shruti.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.3,
              duration: 1,
            }}
          >
            If I could create a universe, every star would tell
            a story about you. And every story would end with us.
          </motion.p>

          {/* Explore button */}
          <motion.button
            className="discover-button"
            onClick={scrollToNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
          >
            ENTER OUR UNIVERSE
            <ArrowDown size={17} />
          </motion.button>
        </div>

        {/* Anniversary countdown */}
        <motion.div
          className="anniversary-countdown"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="countdown-heading">
            <Stars size={14} />
            COUNTING DOWN TO OUR SPECIAL DAY
          </span>

          <div className="countdown-values">
            {[
              ["DAYS", countdown.days],
              ["HOURS", countdown.hours],
              ["MINUTES", countdown.minutes],
              ["SECONDS", countdown.seconds],
            ].map(([label, value]) => (
              <div className="countdown-unit" key={label}>
                <strong>
                  {String(value).padStart(2, "0")}
                </strong>
                <small>{label}</small>
              </div>
            ))}
          </div>

          <span className="anniversary-date">
            20 · 12 · 2026
          </span>
        </motion.div>

        {/* Footer */}
        <div className="hero-footer">
          MADE WITH{" "}
          <Heart size={12} fill="currentColor" />{" "}
          AND A LITTLE MAGIC
        </div>
      </section>

      {/* Our universe section */}
      <section
        className="universe-section"
        id="our-universe"
      >
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="section-kicker">
            A WORLD OF OUR OWN
          </span>

          <h2>
            Our story deserves its own universe.
          </h2>

          <p>
            Every memory, every little moment, every promise —
            I've saved a place for them here.
          </p>

          <div className="coming-soon">
            <Sparkles size={20} />
            <span>
              Something beautiful is waiting to unfold...
            </span>
            <Heart size={18} />
          </div>
        </motion.div>
      </section>
    </main>
  );
}
