import React, { useState } from 'react'
import SelectionFlow from './pages/SelectionFlow'
import QuizPage from './pages/QuizPage'
import Dashboard from './pages/Dashboard'

function App() {
  // State to manage which screen the user sees: 'selection', 'quiz', or 'dashboard'
  const [view, setView] = useState('selection'); 
  const [selectedChapterId, setSelectedChapterId] = useState(null);

  // Function to transition from Chapter selection to the actual Quiz
  const startQuiz = (chapterId) => {
    setSelectedChapterId(chapterId);
    setView('quiz');
  };

  return (
    <div className="App">
      {/* WhatsApp Style Header with a Stats button */}
      <div className="whatsapp-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>SkillBytes Quiz</span>
        {view !== 'dashboard' && (
          <button 
            onClick={() => setView('dashboard')} 
            style={{ 
              fontSize: '14px', 
              background: '#128C7E', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.5)', 
              padding: '5px 12px', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Stats
          </button>
        )}
      </div>
      
      <div className="container">
        {/* Conditional Rendering based on current view */}
        
        {view === 'selection' && (
          <SelectionFlow onStartQuiz={startQuiz} />
        )}

        {view === 'quiz' && (
          <QuizPage 
            chapterId={selectedChapterId} 
            onBack={() => setView('selection')} 
          />
        )}

        {view === 'dashboard' && (
          <Dashboard 
            onBack={() => setView('selection')} 
          />
        )}
      </div>
    </div>
  );
}

export default App;