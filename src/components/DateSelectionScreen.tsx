import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Heart, Send } from 'lucide-react';
import { submitDateSelection, completeVisit, recordClickEvent } from '../services/api';
import { isValidDate, isValidTime } from '../utils/helpers';

interface DateSelectionScreenProps {
  visitorName: string;
  sessionId: string;
  visitorId: string;
  onSubmit: (date: string, time: string) => void;
}

const DateSelectionScreen = ({
  visitorName,
  sessionId,
  visitorId,
  onSubmit,
}: DateSelectionScreenProps) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [errors, setErrors] = useState({ date: '', time: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSelectedDate(value);
    setErrors((prev) => ({ ...prev, date: '' }));
    
    // Record interaction
    recordClickEvent(sessionId, visitorId, visitorName, 'date_picker_interaction', undefined, {
      value,
    }).catch(console.error);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSelectedTime(value);
    setErrors((prev) => ({ ...prev, time: '' }));
    
    // Record interaction
    recordClickEvent(sessionId, visitorId, visitorName, 'time_picker_interaction', undefined, {
      value,
    }).catch(console.error);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    // Validate inputs
    const newErrors = { date: '', time: '' };
    let hasError = false;

    if (!selectedDate) {
      newErrors.date = 'لطفاً یک تاریخ انتخاب کن 📅';
      hasError = true;
    } else if (!isValidDate(selectedDate)) {
      newErrors.date = 'تاریخ نامعتبره! 😕';
      hasError = true;
    }

    if (!selectedTime) {
      newErrors.time = 'لطفاً یک زمان انتخاب کن ⏰';
      hasError = true;
    } else if (!isValidTime(selectedTime)) {
      newErrors.time = 'زمان نامعتبره! 😕';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Record submission click
      await recordClickEvent(sessionId, visitorId, visitorName, 'submit_date_click');

      // Submit date selection
      await submitDateSelection(sessionId, visitorId, visitorName, selectedDate, selectedTime);

      // Mark visit as complete
      await completeVisit(sessionId);

      // Proceed to success screen
      onSubmit(selectedDate, selectedTime);
    } catch (error) {
      console.error('Failed to submit date:', error);
      // Show error but allow retry
      setIsSubmitting(false);
      alert('مشکلی پیش اومد! لطفاً دوباره تلاش کن 🥺');
    }
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Header */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              📅
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-3">
              خب خب! حالا بریم سراغ قرارمون! 😍💗
            </h2>

            <p className="text-xl text-pink-500">
              {visitorName} جان، چه روزی میای باهم بریم بیرون؟ 🥹
            </p>
          </motion.div>

          {/* Date Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <label className="flex items-center gap-3 text-pink-600 font-semibold mb-3 text-lg">
              <Calendar size={24} />
              <span>چه روزی؟ 📅</span>
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              min={today}
              className="w-full px-4 py-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-lg bg-white/80 backdrop-blur transition-all"
              dir="ltr"
            />
            {errors.date && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-pink-500 text-sm mt-2 mr-2"
              >
                {errors.date}
              </motion.p>
            )}
          </motion.div>

          {/* Time Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <label className="flex items-center gap-3 text-pink-600 font-semibold mb-3 text-lg">
              <Clock size={24} />
              <span>چه ساعتی؟ ⏰</span>
            </label>
            <input
              type="time"
              value={selectedTime}
              onChange={handleTimeChange}
              className="w-full px-4 py-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-lg bg-white/80 backdrop-blur transition-all"
              dir="ltr"
            />
            {errors.time && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-pink-500 text-sm mt-2 mr-2"
              >
                {errors.time}
              </motion.p>
            )}
          </motion.div>

          {/* Submit Button */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-5 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⏳
                </motion.div>
                <span>در حال ثبت...</span>
              </>
            ) : (
              <>
                <Send size={24} />
                <span>ثبت قرار عاشقانه‌مون 💌</span>
                <Heart size={24} fill="currentColor" />
              </>
            )}
          </motion.button>

          {/* Decorative elements */}
          {Array.from({ length: 4 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-200 text-3xl"
              style={{
                top: `${10 + i * 20}%`,
                right: i % 2 === 0 ? '2%' : 'auto',
                left: i % 2 === 1 ? '2%' : 'auto',
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {['💕', '💗', '✨', '🎀'][i]}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default DateSelectionScreen;
