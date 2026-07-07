import React, { useState, useEffect } from 'react';

const STAGES = ["Applied", "Screening", "Interview"];

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [jobKeywords, setJobKeywords] = useState("React, JavaScript, Node.js");

  useEffect(() => {
    fetch('http://localhost:5000/api/candidates')
      .then(res => res.json())
      .then(data => setCandidates(data));
  }, []);

  const handleAIScreening = () => {
    fetch('http://localhost:5000/api/screen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requiredSkills: jobKeywords })
    })
    .then(res => res.json())
    .then(data => { 
      if (data.success) setCandidates(data.candidates); 
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-indigo-900 text-white p-5 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">AI Recruitment & ATS Platform</h1>
          <span className="bg-indigo-600 px-3 py-1 rounded-full text-xs font-semibold">AI Automated Screening</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-2">Target Job Description Keywords</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="text" 
              value={jobKeywords} 
              onChange={(e) => setJobKeywords(e.target.value)} 
              className="flex-1 px-4 py-2 border border-slate-300 rounded-xl focus:outline-none" 
            />
            <button 
              onClick={handleAIScreening} 
              className="bg-indigo-600 text-white font-semibold px-6 py-2 rounded-xl"
            >
              ⚡ Run AI Screening Match
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STAGES.map(stage => (
            <div key={stage} className="bg-slate-100/70 border border-slate-200 rounded-2xl p-4">
              <h3 className="font-bold text-slate-700 border-b pb-2 mb-4 flex justify-between items-center">
                <span>{stage} Pipeline</span>
              </h3>
              <div className="space-y-3">
                {candidates.filter(c => c.stage === stage).map(candidate => (
                  <div key={candidate.id} className="bg-white p-4 rounded-xl border shadow-sm">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold">{candidate.name}</h4>
                      {candidate.score > 0 && (
                        <span className="text-xs bg-emerald-100 text-emerald-800 px-2 rounded-full">
                          {candidate.score}% Match
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Skills: {candidate.skills}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}