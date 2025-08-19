
import React from 'react';
import { ResumeData, CustomizationOptions } from '../types';
import { FONT_SIZES } from '../constants';
import Icon from '../components/Icon';

const ClassicTemplate: React.FC<{ resumeData: ResumeData; customization: CustomizationOptions }> = ({ resumeData, customization }) => {
  const { personalDetails, summary, workExperience, education, skills, projects } = resumeData;
  const { themeColor, fontSize } = customization;

  const fontClass = FONT_SIZES.find(f => f.id === fontSize)?.className || 'text-base';

  const renderDescription = (desc: string) => {
    return desc.split('\n').map((line, index) => (
      <p key={index} className="text-gray-700">{line}</p>
    ));
  };

  return (
    <div className={`font-serif ${fontClass} text-gray-800`}>
      {/* Header */}
      <div className="text-center border-b-2 pb-4" style={{ borderColor: themeColor }}>
        <h1 className="text-4xl font-bold tracking-wider">{personalDetails.fullName}</h1>
        <p className="text-xl font-light" style={{ color: themeColor }}>{personalDetails.jobTitle}</p>
        <div className="flex justify-center items-center space-x-4 mt-2 text-sm text-gray-600">
          <span>{personalDetails.email}</span>
          <span>&bull;</span>
          <span>{personalDetails.phone}</span>
          <span>&bull;</span>
          <span>{personalDetails.location}</span>
          {personalDetails.website && <><span>&bull;</span><a href={personalDetails.website} className="hover:underline" style={{ color: themeColor }}>{personalDetails.website}</a></>}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6">
        <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Summary</h2>
        <p className="text-gray-700 text-justify">{summary}</p>
      </div>

      {/* Work Experience */}
      <div className="mt-6">
        <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Experience</h2>
        {workExperience.map((exp) => (
          <div key={exp.id} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h3 className="text-lg font-semibold">{exp.role}</h3>
              <p className="text-sm font-light text-gray-600">{exp.startDate} - {exp.endDate}</p>
            </div>
            <p className="font-medium italic">{exp.company}</p>
            <div className="mt-1 space-y-1 text-sm">{renderDescription(exp.description)}</div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-6">
        <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Education</h2>
        {education.map((edu) => (
          <div key={edu.id} className="mb-2">
            <div className="flex justify-between items-baseline">
                <h3 className="text-lg font-semibold">{edu.institution}</h3>
                <p className="text-sm font-light text-gray-600">{edu.startDate} - {edu.endDate}</p>
            </div>
            <p className="font-medium italic">{edu.degree}</p>
          </div>
        ))}
      </div>
      
      {/* Skills */}
      <div className="mt-6">
        <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Skills</h2>
        <p className="text-gray-700">{skills.map(skill => skill.name).join(' &bull; ')}</p>
      </div>

      {/* Projects */}
       {projects.length > 0 && (
            <div className="mt-6">
                <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>Projects</h2>
                {projects.map((proj) => (
                <div key={proj.id} className="mb-2">
                    <h3 className="text-lg font-semibold">{proj.name}</h3>
                    <p className="text-gray-700 text-sm">{proj.description}</p>
                </div>
                ))}
            </div>
        )}
    </div>
  );
};

export default ClassicTemplate;
