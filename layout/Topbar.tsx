"use client";

import { motion } from "framer-motion";

export default function Topbar() {
  return (
    <div className="h-16 flex items-center justify-between px-6">

      <div className="text-sm text-zinc-400">
        AI Workspace
      </div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-xs text-purple-300"
      >
        AI Active
      </motion.div>

    </div>
  );
}
