import React, { useState } from 'react';
import { ResumeData, WorkExperience, Education, Skill, Project } from '../types';
import { generateSummary, enhanceDescription } from '../services/geminiService';

interface ResumeFormProps {
  resumeData: ResumeData;
  onUpdate: (data: ResumeData) => void;
}

const AiButton: React.FC<{ onClick: () => void; isLoading: boolean }> = ({ onClick, isLoading }) => (
    <button
        type="button"
        onClick={onClick}
        disabled={isLoading}
        className="absolute top-0 right-0 mt-1 mr-1 text-xs bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-2 py-1 rounded-full flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
    >
        {isLoading ? (
            <i data-lucide="loader-2" className="w-3 h-3 animate-spin mr-1"></i>
        ) : (
            <i data-lucide="sparkles" className="w-3 h-3 mr-1"></i>
        )}
        {isLoading ? 'Enhancing...' : 'Enhance with AI'}
    </button>
);


const ResumeForm: React.FC<ResumeFormProps> = ({ resumeData, onUpdate }) => {
    const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

    const handleChange = <T,>(section: keyof ResumeData, value: T) => {
        onUpdate({ ...resumeData, [section]: value });
    };

    const handleNestedChange = (section: 'personalDetails', field: keyof ResumeData['personalDetails'], value: string) => {
        handleChange(section, { ...resumeData.personalDetails, [field]: value });
    };
    
    const handleDynamicChange = <S extends 'workExperience' | 'education' | 'skills' | 'projects'>(
        section: S,
        index: number,
        field: keyof ResumeData[S][number],
        value: string
    ) => {
        const items = resumeData[section].map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        );
        onUpdate({ ...resumeData, [section]: items });
    };

    const addDynamicItem = (section: 'workExperience' | 'education' | 'skills' | 'projects') => {
        const newItem = { id: crypto.randomUUID() };
        let fullNewItem;
        switch(section) {
            case 'workExperience': fullNewItem = {...newItem, company: '', role: '', startDate: '', endDate: '', description: ''}; break;
            case 'education': fullNewItem = {...newItem, institution: '', degree: '', startDate: '', endDate: ''}; break;
            case 'skills': fullNewItem = {...newItem, name: ''}; break;
            case 'projects': fullNewItem = {...newItem, name: '', description: ''}; break;
        }
        onUpdate({ ...resumeData, [section]: [...resumeData[section], fullNewItem] });
    };

    const removeDynamicItem = (section: 'workExperience' | 'education' | 'skills' | 'projects', index: number) => {
        const items = [...resumeData[section]];
        items.splice(index, 1);
        onUpdate({ ...resumeData, [section]: items });
    };
    
    const handleAiSummary = async () => {
        setLoadingStates(prev => ({ ...prev, summary: true }));
        try {
            const expText = resumeData.workExperience.map(e => `${e.role} at ${e.company}: ${e.description}`).join('\n');
            const skillsText = resumeData.skills.map(s => s.name).join(', ');
            const newSummary = await generateSummary(resumeData.personalDetails.jobTitle, expText, skillsText);
            handleChange('summary', newSummary);
        } catch(error) {
            console.error(error);
            alert("Failed to generate summary. Please check console for details.");
        } finally {
            setLoadingStates(prev => ({ ...prev, summary: false }));
        }
    };

    const handleAiDescription = async (index: number) => {
        const experienceId = resumeData.workExperience[index].id;
        setLoadingStates(prev => ({ ...prev, [`work_${experienceId}`]: true }));
        try {
            const newDesc = await enhanceDescription(resumeData.workExperience[index].description);
            handleDynamicChange('workExperience', index, 'description', newDesc);
        } catch(error) {
            console.error(error);
            alert("Failed to enhance description. Please check console for details.");
        } finally {
            setLoadingStates(prev => ({ ...prev, [`work_${experienceId}`]: false }));
        }
    };
    
    return (
        <form className="space-y-8">
            <Section title="Personal Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Full Name" value={resumeData.personalDetails.fullName} onChange={e => handleNestedChange('personalDetails', 'fullName', e.target.value)} />
                    <Input label="Job Title" value={resumeData.personalDetails.jobTitle} onChange={e => handleNestedChange('personalDetails', 'jobTitle', e.target.value)} />
                    <Input label="Email" value={resumeData.personalDetails.email} onChange={e => handleNestedChange('personalDetails', 'email', e.target.value)} type="email"/>
                    <Input label="Phone" value={resumeData.personalDetails.phone} onChange={e => handleNestedChange('personalDetails', 'phone', e.target.value)} type="tel"/>
                    <Input label="Website/Portfolio" value={resumeData.personalDetails.website} onChange={e => handleNestedChange('personalDetails', 'website', e.target.value)} />
                    <Input label="Location" value={resumeData.personalDetails.location} onChange={e => handleNestedChange('personalDetails', 'location', e.target.value)} />
                </div>
            </Section>

            <Section title="Professional Summary">
                <div className="relative">
                    <Textarea label="Summary" value={resumeData.summary} onChange={e => handleChange('summary', e.target.value)} rows={4} />
                    <AiButton onClick={handleAiSummary} isLoading={loadingStates.summary} />
                </div>
            </Section>

            <Section title="Work Experience">
                {resumeData.workExperience.map((exp, index) => (
                    <div key={exp.id} className="p-4 border rounded-lg space-y-4 relative">
                        <DynamicItemControls onRemove={() => removeDynamicItem('workExperience', index)} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <Input label="Company" value={exp.company} onChange={e => handleDynamicChange('workExperience', index, 'company', e.target.value)} />
                           <Input label="Role" value={exp.role} onChange={e => handleDynamicChange('workExperience', index, 'role', e.target.value)} />
                           <Input label="Start Date" value={exp.startDate} onChange={e => handleDynamicChange('workExperience', index, 'startDate', e.target.value)} />
                           <Input label="End Date" value={exp.endDate} onChange={e => handleDynamicChange('workExperience', index, 'endDate', e.target.value)} />
                        </div>
                        <div className="relative">
                           <Textarea label="Description" value={exp.description} onChange={e => handleDynamicChange('workExperience', index, 'description', e.target.value)} rows={5}/>
                           <AiButton onClick={() => handleAiDescription(index)} isLoading={loadingStates[`work_${exp.id}`]} />
                        </div>
                    </div>
                ))}
                <AddItemButton onClick={() => addDynamicItem('workExperience')} text="Add Experience"/>
            </Section>

            <Section title="Education">
                {resumeData.education.map((edu, index) => (
                    <div key={edu.id} className="p-4 border rounded-lg space-y-4 relative">
                        <DynamicItemControls onRemove={() => removeDynamicItem('education', index)} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <Input label="Institution" value={edu.institution} onChange={e => handleDynamicChange('education', index, 'institution', e.target.value)} />
                           <Input label="Degree / Field of Study" value={edu.degree} onChange={e => handleDynamicChange('education', index, 'degree', e.target.value)} />
                           <Input label="Start Date" value={edu.startDate} onChange={e => handleDynamicChange('education', index, 'startDate', e.target.value)} />
                           <Input label="End Date" value={edu.endDate} onChange={e => handleDynamicChange('education', index, 'endDate', e.target.value)} />
                        </div>
                    </div>
                ))}
                <AddItemButton onClick={() => addDynamicItem('education')} text="Add Education"/>
            </Section>

            <Section title="Skills">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {resumeData.skills.map((skill, index) => (
                        <div key={skill.id} className="relative">
                            <Input label="" value={skill.name} onChange={e => handleDynamicChange('skills', index, 'name', e.target.value)} />
                            <button type="button" onClick={() => removeDynamicItem('skills', index)} className="absolute top-1/2 right-2 transform -translate-y-1/2 text-gray-400 hover:text-red-500">
                                <i data-lucide="x" className="w-4 h-4"></i>
                            </button>
                        </div>
                    ))}
                </div>
                 <AddItemButton onClick={() => addDynamicItem('skills')} text="Add Skill"/>
            </Section>

            <Section title="Projects">
                {resumeData.projects.map((proj, index) => (
                    <div key={proj.id} className="p-4 border rounded-lg space-y-4 relative">
                        <DynamicItemControls onRemove={() => removeDynamicItem('projects', index)} />
                        <Input label="Project Name" value={proj.name} onChange={e => handleDynamicChange('projects', index, 'name', e.target.value)} />
                        <Textarea label="Description" value={proj.description} onChange={e => handleDynamicChange('projects', index, 'description', e.target.value)} rows={3}/>
                    </div>
                ))}
                <AddItemButton onClick={() => addDynamicItem('projects')} text="Add Project"/>
            </Section>
        </form>
    );
};

// --- Sub-components for Form ---

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-700 border-b pb-2">{title}</h2>
        <div className="space-y-4">{children}</div>
    </div>
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
        <input {...props} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
);

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
        <textarea {...props} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
);

const AddItemButton: React.FC<{ onClick: () => void; text: string }> = ({ onClick, text }) => (
    <button type="button" onClick={onClick} className="mt-2 w-full text-sm text-indigo-600 bg-indigo-50 hover:bg-indigo-100 font-semibold py-2 px-4 rounded-md flex items-center justify-center">
        <i data-lucide="plus" className="w-4 h-4 mr-2"></i> {text}
    </button>
);

const DynamicItemControls: React.FC<{onRemove: () => void}> = ({onRemove}) => (
    <div className="absolute top-2 right-2">
        <button type="button" onClick={onRemove} className="text-gray-400 hover:text-red-500">
             <i data-lucide="trash-2" className="w-4 h-4"></i>
        </button>
    </div>
);

export default ResumeForm;