import React, { useState, useEffect } from 'react';
import { getExams, getSubjects, getChapters } from '../services/api';
import { BookOpen, ChevronRight, Bookmark, LayoutDashboard } from 'lucide-react'; // Import icons

const SelectionFlow = ({ onStartQuiz }) => {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [chapters, setChapters] = useState([]);
  
  const [step, setStep] = useState('exam'); // exam -> subject -> chapter

  useEffect(() => {
    getExams().then(res => setExams(res.data));
  }, []);

  const handleExamClick = (id) => {
    getSubjects(id).then(res => {
      setSubjects(res.data);
      setStep('subject');
    });
  };

  const handleSubjectClick = (id) => {
    getChapters(id).then(res => {
      setChapters(res.data);
      setStep('chapter');
    });
  };

  return (
    <div>
      {/* Dynamic Header based on step */}
      {step === 'exam' && <h3 style={{color: '#075E54'}}>Start a Quiz</h3>}
      {step === 'subject' && (
        <div style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
          <button onClick={() => setStep('exam')} style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#008069'}}>←</button>
          <h3 style={{color: '#075E54', margin: '0 0 0 10px'}}>Select Subject</h3>
        </div>
      )}
      {step === 'chapter' && (
        <div style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
          <button onClick={() => setStep('subject')} style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#008069'}}>←</button>
          <h3 style={{color: '#075E54', margin: '0 0 0 10px'}}>Select Chapter</h3>
        </div>
      )}


      {step === 'exam' && (
        <>
          {exams.length === 0 ? (
            <p style={{color: 'gray', textAlign: 'center', marginTop: '30px'}}>No exams found. Is the backend running?</p>
          ) : (
            exams.map(e => (
              <div key={e.id} className="list-item" onClick={() => handleExamClick(e.id)}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <div className="list-item-icon">
                        <BookOpen size={20} /> {/* Generic icon for Exam */}
                    </div>
                    <span>{e.name}</span>
                </div>
                <ChevronRight size={20} color="#667781" /> {/* Arrow icon */}
              </div>
            ))
          )}
        </>
      )}

      {step === 'subject' && (
        <>
          {subjects.map(s => (
            <div key={s.id} className="list-item" onClick={() => handleSubjectClick(s.id)}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <div className="list-item-icon">
                        <Bookmark size={20} /> {/* Generic icon for Subject */}
                    </div>
                    <span>{s.name}</span>
                </div>
                <ChevronRight size={20} color="#667781" />
            </div>
          ))}
        </>
      )}

      {step === 'chapter' && (
        <>
          {chapters.map(c => (
            <div key={c.id} className="list-item" onClick={() => onStartQuiz(c.id)}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <div className="list-item-icon" style={{backgroundColor: '#e6ffed'}}>
                        <LayoutDashboard size={20} /> {/* Generic icon for Chapter */}
                    </div>
                    <span style={{fontWeight: '500'}}>{c.name}</span>
                </div>
                <span style={{color: '#008069', fontWeight: 'bold', fontSize: '14px'}}>START</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default SelectionFlow;