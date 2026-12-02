import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  visitorName: string;
  onStart: () => void;
}

const WelcomeScreen = ({ visitorName, onStart }: WelcomeScreenProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-lg w-full">
        <motion.div
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-10 -right-10 text-pink-200/30"
          >
            <Heart size={120} fill="currentColor" />
          </motion.div>
          
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-10 -left-10 text-lavender-200/30"
          >
            <Sparkles size={100} />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 300 }}
            className="relative z-10"
          >
            <div className="mb-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl md:text-7xl mb-4"
              >
                💗
              </motion.div>
            </div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-pink-600 mb-4"
            >
              سلام {visitorName} جون! 🥹💗
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-lg md:text-xl text-pink-500 mb-8"
            >
              یه سورپرایز کوچولو برات دارم...
            </motion.p>

            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-4 rounded-full text-lg md:text-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-3 mx-auto"
            >
              <span>بزن بریم! 🎀</span>
              <Heart size={24} fill="currentColor" />
            </motion.button>
          </motion.div>

          {/* Floating mini hearts */}
          {Array.from({ length: 5 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300"
              style={{
                left: `${20 + i * 15}%`,
                bottom: '10%',
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              💕
            </motion.div>
          ))}
        </motion.div>

        {/* Privacy notice */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center text-pink-400 text-sm mt-6 px-4"
        >
          🔒 پاسخ‌های تو با امنیت کامل ذخیره می‌شن
        </motion.p>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
