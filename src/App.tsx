import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionScreen from './components/QuestionScreen';
import DateSelectionScreen from './components/DateSelectionScreen';
import SuccessScreen from './components/SuccessScreen';
import ErrorScreen from './components/ErrorScreen';
import AdminDashboard from './components/AdminDashboard';
import SetupScreen from './components/SetupScreen';
import FloatingHearts from './components/FloatingHearts';
import { generateSessionId, getUrlParams } from './utils/helpers';
import { createVisit, getUserById } from './services/api';

export type AppScreen = 'welcome' | 'question' | 'date-selection' | 'success' | 'error' | 'loading';

function App() {
  const [screen, setScreen] = useState<AppScreen>('loading');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [sessionId, setSessionId] = useState<string>('');
  const [visitorId, setVisitorId] = useState<string>('');
  const [visitorName, setVisitorName] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSetup, setIsSetup] = useState(false);

  useEffect(() => {
    const checkRoute = async () => {
      // Check if admin route
      if (window.location.pathname === '/report') {
        setIsAdmin(true);
        setScreen('welcome');
        return;
      }

      // Check if setup route
      if (window.location.pathname === '/setup') {
        setIsSetup(true);
        setScreen('welcome');
        return;
      }

      // Get URL parameters
      const params = getUrlParams();
      
      if (!params.id) {
        setScreen('error');
        return;
      }

      setVisitorId(params.id);

      // If name is provided in URL, use it (legacy support)
      if (params.name) {
        setVisitorName(params.name);
        setSessionId(generateSessionId());
        setScreen('welcome');
        return;
      }

      // Otherwise, fetch name from database
      try {
        const user = await getUserById(params.id);
        setVisitorName(user.userName);
        setSessionId(generateSessionId());
        setScreen('welcome');
      } catch (error) {
        console.error('Failed to fetch user:', error);
        setScreen('error');
      }
    };

    checkRoute();
  }, []);

  const handleStart = async () => {
    try {
      // Record visit in database
      await createVisit(sessionId, visitorId, visitorName);
      setScreen('question');
    } catch (error) {
      console.error('Failed to record visit:', error);
      // Continue anyway - don't block user
      setScreen('question');
    }
  };

  const handleQuestionComplete = () => {
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen('date-selection');
    }
  };

  const handleDateSubmit = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setScreen('success');
  };

  if (isAdmin) {
    return <AdminDashboard />;
  }

  if (isSetup) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <FloatingHearts />
        <SetupScreen />
      </div>
    );
  }

  if (screen === 'error') {
    return <ErrorScreen />;
  }

  if (screen === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-6xl"
        >
          💗
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingHearts />
      
      <AnimatePresence mode="wait">
        {screen === 'welcome' && (
          <WelcomeScreen
            key="welcome"
            visitorName={visitorName}
            onStart={handleStart}
          />
        )}
        
        {screen === 'question' && (
          <QuestionScreen
            key={`question-${currentQuestion}`}
            questionNumber={currentQuestion}
            visitorName={visitorName}
            sessionId={sessionId}
            visitorId={visitorId}
            onComplete={handleQuestionComplete}
          />
        )}
        
        {screen === 'date-selection' && (
          <DateSelectionScreen
            key="date-selection"
            visitorName={visitorName}
            sessionId={sessionId}
            visitorId={visitorId}
            onSubmit={handleDateSubmit}
          />
        )}
        
        {screen === 'success' && (
          <SuccessScreen
            key="success"
            visitorName={visitorName}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
