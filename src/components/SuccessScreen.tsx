import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { formatPersianDate, formatPersianTime } from '../utils/helpers';

interface SuccessScreenProps {
  visitorName: string;
  selectedDate: string;
  selectedTime: string;
}

const SuccessScreen = ({ visitorName, selectedDate, selectedTime }: SuccessScreenProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ scale: 0.5, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Envelope animation effect */}
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="relative"
          >
            {/* Success emoji */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl mb-6"
            >
              💌
            </motion.div>

            {/* Success message */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold text-pink-600 mb-4"
            >
              یوهووو! پس منتظرت می‌مونم! 🥹💗
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-pink-500 mb-8"
            >
              {visitorName} جون، قرار عاشقانه‌مون ثبت شد! ✨
            </motion.p>

            {/* Date and time display */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
              className="bg-gradient-to-r from-pink-100 to-lavender-100 rounded-2xl p-6 mb-6 border-2 border-pink-200"
            >
              <div className="mb-4">
                <p className="text-pink-400 text-sm mb-1">📅 تاریخ قرار:</p>
                <p className="text-pink-600 font-bold text-lg">
                  {formatPersianDate(selectedDate)}
                </p>
              </div>
              <div>
                <p className="text-pink-400 text-sm mb-1">⏰ ساعت قرار:</p>
                <p className="text-pink-600 font-bold text-lg">
                  {formatPersianTime(selectedTime)}
                </p>
              </div>
            </motion.div>

            {/* Final message */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="space-y-3"
            >
              <p className="text-pink-500 text-lg">
                خیلی خوشحالم که قبول کردی! 🥰
              </p>
              <p className="text-pink-400">
                دیدنت رو چشم‌به‌راهم 💗
              </p>
            </motion.div>
          </motion.div>

          {/* Floating hearts animation */}
          {Array.from({ length: 20 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300 text-3xl pointer-events-none"
              initial={{
                x: Math.random() * 100 - 50,
                y: 50,
                opacity: 0,
              }}
              animate={{
                y: -100,
                x: Math.random() * 200 - 100,
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              {['💗', '💕', '✨', '💖'][i % 4]}
            </motion.div>
          ))}

          {/* Decorative sparkles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-10 -right-10 text-pink-200/40"
          >
            <Sparkles size={120} />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-10 -left-10 text-lavender-200/40"
          >
            <Heart size={100} fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Additional message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center text-pink-400 text-sm mt-6"
        >
          می‌تونی این صفحه رو ببندی 💗
        </motion.p>
      </div>
    </motion.div>
  );
};

export default SuccessScreen;
