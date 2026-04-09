import { motion } from "motion/react";
import "./App.css";

function App() {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <motion.div
        className="h-20 w-20 bg-red-400 rounded-lg"
        initial={{ scale: 1.8 }}
        animate={{
          scale: 2,
          transition: { duration: 2, ease: "easeInOut" },
        }}
      />
    </div>
  );
}

export default App;
