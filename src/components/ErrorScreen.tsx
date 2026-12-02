import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const ErrorScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="glass rounded-3xl p-8 md:p-12 text-center max-w-lg"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
        >
          <AlertCircle size={80} className="text-pink-400 mx-auto mb-6" />
        </motion.div>

        <h1 className="text-3xl font-bold text-pink-600 mb-4">
          اوه! 😕
        </h1>

        <p className="text-xl text-pink-500 mb-6">
          یه چیزی اشتباهه!
        </p>

        <div className="bg-pink-50 rounded-2xl p-6 mb-6 text-right">
          <p className="text-pink-600 mb-3">
            برای استفاده از این برنامه، باید از لینک اختصاصی خودت استفاده کنی 💗
          </p>
          <p className="text-pink-500 text-sm mb-3">
            لینک باید شامل شناسه (ID) تو باشه
          </p>
          <p className="text-pink-400 text-xs">
            برای ساخت لینک اختصاصی به <a href="/setup" className="underline font-semibold">/setup</a> برو
          </p>
        </div>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl"
        >
          🔗
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ErrorScreen;
