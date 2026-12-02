import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { getQuestionText, questions } from '../data/questions';
import { recordClickEvent, saveAnswer } from '../services/api';

interface QuestionScreenProps {
  questionNumber: number;
  visitorName: string;
  sessionId: string;
  visitorId: string;
  onComplete: () => void;
}

const QuestionScreen = ({
  questionNumber,
  visitorName,
  sessionId,
  visitorId,
  onComplete,
}: QuestionScreenProps) => {
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesSize, setYesSize] = useState(1);
  const [noSize, setNoSize] = useState(1);
  const [showMessage, setShowMessage] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questionText = getQuestionText(questionNumber, visitorName);
  const totalQuestions = questions.length;

  useEffect(() => {
    // Reset state for new question
    setNoClickCount(0);
    setYesSize(1);
    setNoSize(1);
    setShowMessage(false);
  }, [questionNumber]);

  const handleNoClick = async () => {
    if (isSubmitting) return;

    const newCount = noClickCount + 1;
    setNoClickCount(newCount);

    // Record click event
    try {
      await recordClickEvent(
        sessionId,
        visitorId,
        visitorName,
        'no_click',
        questionNumber + 1,
        { clickCount: newCount }
      );
    } catch (error) {
      console.error('Failed to record NO click:', error);
    }

    // Visual feedback based on click count
    if (newCount === 1) {
      setNoSize(0.8);
      setYesSize(1.2);
      setTimeout(() => setNoSize(1), 300);
    } else if (newCount === 2) {
      setNoSize(0.6);
      setYesSize(1.4);
      // Shake animation handled by motion.div
    } else if (newCount >= 3) {
      setNoSize(0.4);
      setYesSize(1.6);
      setShowMessage(true);
    }
  };

  const handleYesClick = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    // Create heart explosion
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight / 2,
    }));
    setHearts(newHearts);

    try {
      // Record click event
      await recordClickEvent(
        sessionId,
        visitorId,
        visitorName,
        'yes_click',
        questionNumber + 1
      );

      // Save answer
      await saveAnswer(
        sessionId,
        visitorId,
        visitorName,
        questionNumber + 1,
        questionText,
        'yes'
      );

      // Wait for animation
      setTimeout(() => {
        onComplete();
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to save answer:', error);
      // Continue anyway
      setTimeout(() => {
        onComplete();
        setIsSubmitting(false);
      }, 1000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      {/* Heart explosion animation */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ x: heart.x, y: heart.y, scale: 1, opacity: 1 }}
            animate={{
              y: heart.y - 200,
              scale: 1.5,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="fixed pointer-events-none text-4xl z-50"
          >
            💗
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="max-w-2xl w-full">
        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2 px-4">
            <span className="text-pink-500 font-semibold">
              سوال {questionNumber + 1} از {totalQuestions}
            </span>
            <span className="text-pink-400 text-sm">
              {Math.round(((questionNumber + 1) / totalQuestions) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((questionNumber + 1) / totalQuestions) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-pink-400 to-pink-500"
            />
          </div>
        </motion.div>

        {/* Question card */}
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Question emoji */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl md:text-7xl text-center mb-6"
          >
            {questions[questionNumber].emoji}
          </motion.div>

          {/* Question text */}
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-pink-600 text-center mb-12 leading-relaxed"
          >
            {questionText}
          </motion.h2>

          {/* Playful message after 3 NO clicks */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="bg-pink-50 border-2 border-pink-300 rounded-2xl p-4 mb-6 text-center"
              >
                <p className="text-pink-600 font-semibold text-lg">
                  نه دیگه شیطونی بسه! 😂
                </p>
                <p className="text-pink-500 mt-2">
                  بیا این بله خوشگله رو بزن 💗
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            {/* YES button */}
            <motion.button
              animate={{ scale: yesSize }}
              whileHover={{ scale: yesSize * 1.05 }}
              whileTap={{ scale: yesSize * 0.95 }}
              onClick={handleYesClick}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-3 order-1 md:order-2 disabled:opacity-50"
            >
              <Heart size={28} fill="currentColor" />
              <span>بله 💗</span>
            </motion.button>

            {/* NO button */}
            <motion.button
              animate={{
                scale: noSize,
                rotate: noClickCount === 2 ? [0, -10, 10, -10, 10, 0] : 0,
              }}
              transition={{
                rotate: { duration: 0.5 },
              }}
              whileHover={{ scale: noSize * 1.05 }}
              whileTap={{ scale: noSize * 0.95 }}
              onClick={handleNoClick}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-3 order-2 md:order-1 disabled:opacity-50"
            >
              <X size={28} />
              <span>خیر 🙈</span>
            </motion.button>
          </div>

          {/* Decorative floating hearts */}
          {Array.from({ length: 3 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-200 text-3xl"
              style={{
                top: `${20 + i * 25}%`,
                right: i % 2 === 0 ? '5%' : 'auto',
                left: i % 2 === 1 ? '5%' : 'auto',
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              💕
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default QuestionScreen;
