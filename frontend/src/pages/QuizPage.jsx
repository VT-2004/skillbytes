import React, { useState, useEffect } from 'react';
import { getQuestions, submitAnswer } from '../services/api';

const QuizPage = ({ chapterId, onBack }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [shownTimestamp, setShownTimestamp] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Fetch questions when the component loads
  useEffect(() => {
    getQuestions(chapterId).then(res => {
      setQuestions(res.data);
      // Requirement: Store question shown timestamp
      setShownTimestamp(new Date().toISOString());
    });
  }, [chapterId]);

  const handleNext = async () => {
    // Requirement: Store answer submitted timestamp
    const submittedTimestamp = new Date().toISOString();
    
    // Requirement: Calculate response duration
    const duration = (new Date(submittedTimestamp) - new Date(shownTimestamp)) / 1000;

    // Check if the answer is correct for the internal score
    if (selectedOption === questions[currentIndex].correct_option) {
      setScore(prev => prev + 1);
    }

    // Construct the data object for the backend analytics
    const responseData = {
      session_id: "user_session_001", // Dummy session ID
      question_id: questions[currentIndex].id,
      selected_option: selectedOption,
      shown_timestamp: shownTimestamp,
      submitted_timestamp: submittedTimestamp,
      duration_seconds: duration
    };

    // Send data to backend
    try {
      await submitAnswer(responseData);
    } catch (error) {
      console.error("Failed to save response", error);
    }

    // Logic to move to next question or finish the quiz
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShownTimestamp(new Date().toISOString()); // Reset timer for the next question
    } else {
      setIsFinished(true);
    }
  };

  // Loading state
  if (questions.length === 0) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading questions...</div>;
  }

  // Final Score Screen
  if (isFinished) {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <div style={{ fontSize: '60px' }}>🏁</div>
        <h2 style={{ color: '#075E54' }}>Quiz Finished!</h2>
        
        <div style={{ 
          background: 'white', 
          padding: '30px', 
          borderRadius: '15px', 
          margin: '20px 0',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)' 
        }}>
          <p style={{ color: '#667781', fontWeight: 'bold', marginBottom: '10px' }}>YOUR RESULTS</p>
          <h1 style={{ margin: 0, fontSize: '48px', color: '#008069' }}>
            {score} <span style={{ fontSize: '20px', color: '#667781' }}>/ {questions.length}</span>
          </h1>
        </div>

        <button 
          onClick={onBack}
          style={{
            width: '100%',
            padding: '15px',
            backgroundColor: '#008069',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div>
      {/* Progress Indicator */}
      <div style={{ marginBottom: '15px', fontSize: '14px', color: '#667781', fontWeight: '500' }}>
        QUESTION {currentIndex + 1} OF {questions.length}
      </div>

      {/* Question Card */}
      <div style={{ 
        background: 'white', 
        padding: '25px', 
        borderRadius: '12px', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0, color: '#111b21', lineHeight: '1.4' }}>
          {currentQ.question_text}
        </h3>
        
        <div style={{ marginTop: '20px' }}>
          {currentQ.options.map((option, index) => (
            <div 
              key={index} 
              className="list-item"
              style={{ 
                border: selectedOption === index ? '2px solid #008069' : '1px solid #e9edef',
                backgroundColor: selectedOption === index ? '#dcf8c6' : 'white',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '10px',
                cursor: 'pointer',
                transition: '0.2s'
              }}
              onClick={() => setSelectedOption(index)}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ 
                  width: '20px', 
                  height: '20px', 
                  borderRadius: '50%', 
                  border: '2px solid #008069', 
                  marginRight: '12px',
                  backgroundColor: selectedOption === index ? '#008069' : 'transparent'
                }} />
                {option}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button 
        disabled={selectedOption === null}
        onClick={handleNext}
        style={{
          width: '100%',
          padding: '18px',
          backgroundColor: selectedOption === null ? '#e9edef' : '#008069',
          color: selectedOption === null ? '#667781' : 'white',
          border: 'none',
          borderRadius: '30px', // WhatsApp style rounded button
          fontWeight: 'bold',
          fontSize: '16px',
          cursor: selectedOption === null ? 'not-allowed' : 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        {currentIndex === questions.length - 1 ? 'FINISH QUIZ' : 'NEXT QUESTION'}
      </button>
    </div>
  );
};

export default QuizPage;