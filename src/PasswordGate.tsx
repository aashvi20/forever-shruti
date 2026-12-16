
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LockKeyhole,
  Heart,
  Sparkles,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

interface PasswordGateProps {
  onUnlock: () => void;
}

export default function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
        className="welcome-content password-content"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="welcome-sparkle"
          animate={{ rotate: 360, scale: [1, 1.12, 1] }}
          transition={{
            rotate: { duration: 18, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity },
          }}
        >
          <Sparkles size={26} />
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

        <motion.div
          className="password-lock-orbit"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="password-lock-ring">
            <LockKeyhole size={35} strokeWidth={1.3} />
          </div>
        </motion.div>

        <form className="password-form" onSubmit={handleSubmit}>
          <label className="password-label">
            YOUR SECRET WORD
          </label>

          <motion.div
            className={`password-input-shell ${error ? "has-error" : ""}`}
            animate={error ? { x: [-7, 7, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <LockKeyhole className="password-field-lock" size={19} />

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter your secret word"
              autoComplete="off"
              aria-label="Secret password"
              required
            />

            <button
              type="button"
              className="password-visibility"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </motion.div>

          <div className="password-error-slot">
            <AnimatePresence>
              {error && (
                <motion.p
                  className="password-error"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  That isn't the magic word. Try once more. ♡
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            className="welcome-button password-submit"
            type="submit"
            whileHover={{ scale: 1.035 }}
            whileTap={{ scale: 0.96 }}
          >
            UNLOCK OUR UNIVERSE
            <ArrowRight size={17} />
          </motion.button>
        </form>

        <p className="password-hint">
          <Heart size={11} fill="currentColor" />
          A LITTLE SECRET BETWEEN TWO HEARTS
        </p>

        <p className="welcome-footer">
          MADE WITH LOVE, JUST FOR SHRUTI
        </p>
      </motion.div>
    </motion.main>
  );
}
