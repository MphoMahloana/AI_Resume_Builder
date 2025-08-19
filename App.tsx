
import React, { useState, useCallback } from 'react';
import { ResumeData, TemplateId, CustomizationOptions } from './types';
import { DEFAULT_RESUME_DATA, TEMPLATES, CUSTOMIZATION_COLORS, FONT_SIZES } from './constants';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import CustomizationPanel from './components/CustomizationPanel';
import AtsChecker from './components/AtsChecker';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(DEFAULT_RESUME_DATA);
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>('modern');
  const [customization, setCustomization] = useState<CustomizationOptions>({
    themeColor: CUSTOMIZATION_COLORS[0].hex,
    fontSize: 'medium',
  });
  const [activeTab, setActiveTab] = useState<'editor' | 'ats'>('editor');

  const handleResumeDataChange = useCallback((newData: Partial<ResumeData>) => {
    setResumeData(prev => ({ ...prev, ...newData }));
  }, []);

  const handleTemplateChange = useCallback((templateId: TemplateId) => {
    setActiveTemplate(templateId);
  }, []);

  const handleCustomizationChange = useCallback((newOptions: Partial<CustomizationOptions>) => {
    setCustomization(prev => ({ ...prev, ...newOptions }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <header className="bg-white shadow-md w-full sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <i data-lucide="file-text" className="text-white"></i>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Intelligent Resume Generator</h1>
            </div>
            <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setActiveTab('editor')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'editor' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  <i data-lucide="edit" className="w-4 h-4 inline-block mr-2"></i>
                  Editor
                </button>
                <button 
                  onClick={() => setActiveTab('ats')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'ats' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  <i data-lucide="scan-line" className="w-4 h-4 inline-block mr-2"></i>
                  ATS & Job Match
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          <div className="bg-white p-6 rounded-xl shadow-lg overflow-y-auto" style={{maxHeight: 'calc(100vh - 120px)'}}>
            {activeTab === 'editor' ? (
              <ResumeForm resumeData={resumeData} onUpdate={setResumeData} />
            ) : (
              <AtsChecker resumeData={resumeData} />
            )}
          </div>
          
          <div className="flex flex-col gap-8">
            <CustomizationPanel 
              templates={TEMPLATES}
              activeTemplate={activeTemplate}
              onTemplateChange={handleTemplateChange}
              customization={customization}
              onCustomizationChange={handleCustomizationChange}
              colors={CUSTOMIZATION_COLORS}
              fontSizes={FONT_SIZES}
            />
            <div className="flex-grow">
              <ResumePreview 
                resumeData={resumeData}
                templateId={activeTemplate} 
                customization={customization}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
