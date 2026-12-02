import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Save, ArrowRight } from 'lucide-react';
import { saveUser } from '../services/api';

const SetupScreen = () => {
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId || !userName) {
      setError('لطفاً هر دو فیلد را پر کنید');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Save user to database
      await saveUser(userId, userName);

      // Generate link
      const baseUrl = window.location.origin;
      const link = `${baseUrl}/?id=${encodeURIComponent(userId)}`;
      setGeneratedLink(link);
    } catch (err) {
      console.error('Failed to save user:', err);
      setError('خطا در ذخیره اطلاعات. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('لینک کپی شد! 💗');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full"
      >
        <div className="glass rounded-3xl p-8 md:p-12">
          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              🔗
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">
              ساخت لینک اختصاصی 💗
            </h1>
            <p className="text-pink-500">
              یک لینک رمانتیک برای عزیزت بساز!
            </p>
          </motion.div>

          {!generatedLink ? (
            // Setup Form
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User ID Input */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-pink-600 font-semibold mb-2 text-lg">
                  شناسه (ID):
                </label>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="مثلاً: 1"
                  className="w-full px-4 py-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-lg bg-white/80 backdrop-blur transition-all"
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* User Name Input */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-pink-600 font-semibold mb-2 text-lg">
                  نام:
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="مثلاً: آریا"
                  className="w-full px-4 py-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-lg bg-white/80 backdrop-blur transition-all"
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 text-red-600 text-center"
                >
                  {error}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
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
                    <span>در حال ذخیره...</span>
                  </>
                ) : (
                  <>
                    <Save size={24} />
                    <span>ساخت لینک 💗</span>
                    <Heart size={24} fill="currentColor" />
                  </>
                )}
              </motion.button>
            </form>
          ) : (
            // Generated Link Display
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-pink-100 to-lavender-100 rounded-2xl p-6 border-2 border-pink-200">
                <p className="text-pink-600 font-semibold mb-3 text-center">
                  لینک اختصاصی شما آماده است! 🎉
                </p>
                <div className="bg-white rounded-xl p-4 mb-4 break-all text-pink-700 font-mono text-sm">
                  {generatedLink}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="w-full bg-gradient-to-r from-lavender-400 to-lavender-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                >
                  <span>کپی لینک 📋</span>
                </button>
              </div>

              <div className="bg-pink-50 rounded-2xl p-6 text-center">
                <p className="text-pink-600 mb-2">✨ توجه:</p>
                <p className="text-pink-500 text-sm">
                  این لینک فقط با شناسه (ID) کار می‌کنه و نام به صورت خودکار از دیتابیس خونده میشه!
                </p>
              </div>

              {/* Create Another Link */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setGeneratedLink('');
                  setUserId('');
                  setUserName('');
                  setError('');
                }}
                className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white px-6 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
              >
                <span>ساخت لینک جدید</span>
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          )}

          {/* Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-center"
          >
            <p className="text-pink-400 text-sm">
              💗 با این لینک، دیگه نیازی نیست اسم رو توی آدرس بنویسی
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SetupScreen;
