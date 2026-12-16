
import { motion } from "framer-motion";
import { Heart, Sparkles, MailOpen } from "lucide-react";

interface WelcomeProps {
  onEnter: () => void;
}

export default function Welcome({ onEnter }: WelcomeProps) {
  return (
    <motion.main
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="welcome-stars" />

      <motion.div
        className="welcome-content"
        initial={{ y: 35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <motion.div
          className="welcome-sparkle"
          animate={{ rotate: 360, scale: [1, 1.15, 1] }}
          transition={{
            rotate: { duration: 18, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity },
          }}
        >
          <Sparkles size={25} />
        </motion.div>

        <p className="welcome-eyebrow">
          A LITTLE SOMETHING FOR SOMEONE SPECIAL
        </p>

        <h1>
          A universe
          <br />
          <span>made for you.</span>
        </h1>

        <p className="welcome-message">
          Somewhere between a thousand stars and a million memories,
          there's a little world that belongs only to us.
        </p>

        <motion.div
          className="welcome-envelope"
          animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="envelope-glow" />
          <MailOpen size={66} strokeWidth={1} />
          <Heart className="envelope-heart" size={23} fill="currentColor" />
        </motion.div>

        <motion.button
          className="welcome-button"
          onClick={onEnter}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
        >
          OPEN YOUR LITTLE UNIVERSE
          <Heart size={16} fill="currentColor" />
        </motion.button>

        <p className="welcome-footer">
          MADE WITH LOVE, JUST FOR SHRUTI
        </p>
      </motion.div>
    </motion.main>
  );
}
