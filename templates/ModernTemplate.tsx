
import React from 'react';
import { ResumeData, CustomizationOptions } from '../types';
import { FONT_SIZES } from '../constants';
import Icon from '../components/Icon';

const ModernTemplate: React.FC<{ resumeData: ResumeData; customization: CustomizationOptions }> = ({ resumeData, customization }) => {
  const { personalDetails, summary, workExperience, education, skills, projects } = resumeData;
  const { themeColor, fontSize } = customization;

  const fontClass = FONT_SIZES.find(f => f.id === fontSize)?.className || 'text-base';
  
  const renderDescription = (desc: string) => {
    return desc.split('\n').map((line, index) => (
      <p key={index} className="text-gray-600">{line}</p>
    ));
  };

  return (
    <div className={`font-sans ${fontClass} flex`}>
      {/* Left Column (Sidebar) */}
      <div className="w-1/3 p-6 text-white" style={{ backgroundColor: themeColor }}>
        <div className="text-center">
          <h1 className="text-3xl font-bold">{personalDetails.fullName}</h1>
          <p className="text-lg font-light mt-1">{personalDetails.jobTitle}</p>
        </div>
        
        <div className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-white border-opacity-50 pb-1 mb-3">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center"><Icon name="mail" className="w-4 h-4 mr-2" />{personalDetails.email}</li>
            <li className="flex items-center"><Icon name="phone" className="w-4 h-4 mr-2" />{personalDetails.phone}</li>
            <li className="flex items-center"><Icon name="map-pin" className="w-4 h-4 mr-2" />{personalDetails.location}</li>
            {personalDetails.website && <li className="flex items-center"><Icon name="globe" className="w-4 h-4 mr-2" /><a href={personalDetails.website} className="hover:underline">{personalDetails.website}</a></li>}
          </ul>
        </div>
        
        <div className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-white border-opacity-50 pb-1 mb-3">Skills</h2>
          <ul className="space-y-1 text-sm list-disc list-inside">
            {skills.map(skill => <li key={skill.id}>{skill.name}</li>)}
          </ul>
        </div>
        
         <div className="mt-8">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-white border-opacity-50 pb-1 mb-3">Education</h2>
          {education.map(edu => (
            <div key={edu.id} className="text-sm">
              <h3 className="font-bold">{edu.institution}</h3>
              <p>{edu.degree}</p>
              <p className="opacity-80">{edu.startDate} - {edu.endDate}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Right Column (Main Content) */}
      <div className="w-2/3 p-6">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Summary</h2>
          <p className="text-gray-700 text-justify">{summary}</p>
        </div>
        
        <div className="mt-6">
          <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: themeColor }}>Experience</h2>
          {workExperience.map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-lg font-semibold text-gray-800">{exp.role}</h3>
                <p className="text-sm font-light text-gray-500">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="font-medium text-gray-600">{exp.company}</p>
              <div className="mt-1 space-y-1 text-sm">{renderDescription(exp.description)}</div>
            </div>
          ))}
        </div>
        
        {projects.length > 0 && (
            <div className="mt-6">
                <h2 className="text-xl font-bold uppercase tracking-wider mb-4" style={{ color: themeColor }}>Projects</h2>
                {projects.map((proj) => (
                <div key={proj.id} className="mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{proj.name}</h3>
                    <p className="text-gray-700 text-sm">{proj.description}</p>
                </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
