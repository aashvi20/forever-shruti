
import { useState } from "react";
import { motion } from "framer-motion";
import { LockKeyhole, Heart, Sparkles } from "lucide-react";

interface PasswordGateProps {
  onUnlock: () => void;
}

export default function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password.trim().toLowerCase() === "vishnu") {
      setError(false);
      onUnlock();
    } else {
      setError(true);
      setPassword("");
    }
  };

  return (
    <motion.main
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="welcome-stars" />

      <motion.div
        className="welcome-content"
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="welcome-sparkle"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles size={25} />
        </motion.div>

        <p className="welcome-eyebrow">A LITTLE SECRET TO BEGIN</p>

        <h1>
          Only you
          <br />
          <span>know the way.</span>
        </h1>

        <p className="welcome-message">
          Some little worlds have secret doors.
          <br />
          Enter the magic word to open yours.
        </p>

        <div className="password-icon">
          <LockKeyhole size={42} strokeWidth={1.2} />
        </div>

        <form className="password-form" onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            placeholder="Enter your secret word"
            autoComplete="off"
            aria-label="Secret password"
          />

          {error && (
            <p className="password-error">
              Not quite, sweetheart. Try again. ♡
            </p>
          )}

          <motion.button
            className="welcome-button"
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            UNLOCK OUR UNIVERSE
            <Heart size={16} fill="currentColor" />
          </motion.button>
        </form>

        <p className="welcome-footer">A SECRET BETWEEN TWO HEARTS</p>
      </motion.div>
    </motion.main>
  );
        }
