import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionScreen from './components/QuestionScreen';
import DateSelectionScreen from './components/DateSelectionScreen';
import SuccessScreen from './components/SuccessScreen';
import ErrorScreen from './components/ErrorScreen';
import AdminDashboard from './components/AdminDashboard';
import FloatingHearts from './components/FloatingHearts';
import { generateSessionId, getUrlParams } from './utils/helpers';
import { createVisit } from './services/api';

export type AppScreen = 'welcome' | 'question' | 'date-selection' | 'success' | 'error';

function App() {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [sessionId, setSessionId] = useState<string>('');
  const [visitorId, setVisitorId] = useState<string>('');
  const [visitorName, setVisitorName] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if admin route
    if (window.location.pathname === '/report') {
      setIsAdmin(true);
      return;
    }

    // Get URL parameters
    const params = getUrlParams();
    
    if (!params.id || !params.name) {
      setScreen('error');
      return;
    }

    setVisitorId(params.id);
    setVisitorName(params.name);
    setSessionId(generateSessionId());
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

  if (screen === 'error') {
    return <ErrorScreen />;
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
