import { motion } from "framer-motion";

export function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <motion.div
        animate={{
          background: [
            "radial-gradient(circle at 20% 20%, #3b82f6, transparent)",
            "radial-gradient(circle at 80% 80%, #9333ea, transparent)",
            "radial-gradient(circle at 20% 20%, #3b82f6, transparent)"
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-full h-full opacity-30"
      />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

    </div>
  );
}