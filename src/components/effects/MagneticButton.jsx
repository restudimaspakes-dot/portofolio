import { motion, useMotionValue } from "framer-motion";

export function MagneticButton({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  function handleMouse(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  }

  return (
    <motion.button
      style={{ x, y }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="bg-blue-500 px-6 py-3 rounded-2xl"
    >
      {children}
    </motion.button>
  );
}