
import { motion } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";

const memories = [
  {
    number: "01",
    date: "THE BEGINNING",
    title: "Where our story begins",
    description:
      "Every beautiful story has a beginning. This is where ours belongs.",
    icon: "✦",
  },
  {
    number: "02",
    date: "LITTLE MOMENTS",
    title: "The moments that became everything",
    description:
      "The smiles, the conversations, and all those little things worth keeping forever.",
    icon: "♡",
  },
  {
    number: "03",
    date: "OUR JOURNEY",
    title: "Growing together",
    description:
      "Through every chapter, every laugh, and every memory, we keep choosing us.",
    icon: "∞",
  },
];

export default function StoryTimeline() {
  return (
    <section className="story-section" id="our-story">
      <motion.div
        className="story-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-kicker">
          <Sparkles size={13} /> OUR LITTLE HISTORY
        </span>

        <h2>Every love has a story.</h2>

        <p>
          And these are the chapters I never want to forget.
        </p>
      </motion.div>

      <div className="story-timeline">
        <div className="timeline-line" />

        {memories.map((memory, index) => (
          <motion.article
            className={`memory-card ${
              index % 2 === 0 ? "memory-left" : "memory-right"
            }`}
            key={memory.number}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="memory-marker">
              <Heart size={15} fill="currentColor" />
            </div>

            <div className="memory-content">
              <span className="memory-date">
                {memory.icon} &nbsp; {memory.date}
              </span>

              <span className="memory-number">
                CHAPTER {memory.number}
              </span>

              <h3>{memory.title}</h3>

              <p>{memory.description}</p>

              <div className="memory-footer">
                <Stars size={14} />
                <span>A piece of forever</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="story-ending">
        <Heart size={19} fill="currentColor" />
        <p>And our story is still being written...</p>
      </div>
    </section>
  );
}
