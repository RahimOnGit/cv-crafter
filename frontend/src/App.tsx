import React, { useState } from 'react';
import Wizard from './components/Wizard';
import Preview from './components/Preview';
import { CV } from 'cv-crafter-shared';

const App: React.FC = () => {
  const [cvData, setCvData] = useState<CV>({
    personalInfo: { name: '', email: '' },
    education: [],
    experience: [],
    skills: [],
  } as CV);

  const [draftId, setDraftId] = React.useState('');
  const exportPdf = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cvData),
      });
      if (!response.ok) throw new Error('PDF generation failed');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cv.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert('Error generating PDF');
    }
  };

  const saveDraft = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/save-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cvData),
      });
      if (!response.ok) throw new Error('Save draft failed');
      const result = await response.json();
      alert(`Draft saved with id: ${result.id}`);
    } catch (e) {
      console.error(e);
      alert('Error saving draft');
    }
  };

  const loadDraft = async () => {
    try {
      if (!draftId) { alert('Enter draft ID'); return; }
      const response = await fetch(`http://localhost:4000/api/draft/${draftId}`);
      if (!response.ok) throw new Error('Draft not found');
      const data = await response.json();
      setCvData(data);
      alert('Draft loaded');
    } catch (e) {
      console.error(e);
      alert('Error loading draft');
    }
  };

  // exportPdf defined above for PDF download

  // exportPdf already defined above

  return (
    <div className="flex min-h-screen bg-slateGray p-8">
      {/* Left pane – form wizard with glass effect */}
      <div className="flex-1 max-w-lg mr-8 glass-card p-6">
        <h1 className="text-3xl font-bold mb-6 text-primary">CV Crafter</h1>
        <Wizard onDataChange={setCvData} />
        <div className="flex flex-col space-y-4 mt-6">
          <button onClick={exportPdf} className="btn btn-primary">
            Download PDF
          </button>
          <button onClick={saveDraft} className="btn btn-primary">
            Save Draft
          </button>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Draft ID"
              value={draftId}
              onChange={e => setDraftId(e.target.value)}
              className="input input-bordered w-full"
            />
            <button onClick={loadDraft} className="btn btn-primary">
              Load Draft
            </button>
          </div>
        </div>
      </div>
      {/* Right pane – live preview with glass effect */}
      <div className="flex-1 glass-card p-6 overflow-auto">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Live Preview</h2>
        <Preview data={cvData} />
      </div>
    </div>
  );
};

export default App;
