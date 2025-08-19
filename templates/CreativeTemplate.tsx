
import React from 'react';
import { ResumeData, CustomizationOptions } from '../types';
import { FONT_SIZES } from '../constants';
import Icon from '../components/Icon';

const CreativeTemplate: React.FC<{ resumeData: ResumeData; customization: CustomizationOptions }> = ({ resumeData, customization }) => {
  const { personalDetails, summary, workExperience, education, skills, projects } = resumeData;
  const { themeColor, fontSize } = customization;

  const fontClass = FONT_SIZES.find(f => f.id === fontSize)?.className || 'text-base';

  const renderDescription = (desc: string) => {
    return desc.split('\n').map((line, index) => (
      <p key={index} className="text-gray-600">{line}</p>
    ));
  };
  
  return (
    <div className={`font-sans ${fontClass} text-gray-800 bg-gray-50 p-4`}>
      {/* Header */}
      <header className="flex items-center space-x-6 p-6 rounded-lg" style={{ backgroundColor: themeColor }}>
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl font-bold" style={{color: themeColor}}>
            {personalDetails.fullName.split(' ').map(n=>n[0]).join('')}
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">{personalDetails.fullName}</h1>
          <p className="text-xl font-light text-white opacity-90">{personalDetails.jobTitle}</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-6 mt-6">
        {/* Left Column */}
        <div className="col-span-1 space-y-6">
          {/* Contact */}
          <section>
            <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="circle-user-round" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Contact</h2>
            <div className="mt-2 space-y-1 text-sm">
                <p className="flex items-center"><Icon name="mail" className="w-4 h-4 mr-2 text-gray-500"/> {personalDetails.email}</p>
                <p className="flex items-center"><Icon name="phone" className="w-4 h-4 mr-2 text-gray-500"/> {personalDetails.phone}</p>
                <p className="flex items-center"><Icon name="map-pin" className="w-4 h-4 mr-2 text-gray-500"/> {personalDetails.location}</p>
                {personalDetails.website && <p className="flex items-center"><Icon name="globe" className="w-4 h-4 mr-2 text-gray-500"/> <a href={personalDetails.website} className="hover:underline" style={{ color: themeColor }}>{personalDetails.website}</a></p>}
            </div>
          </section>
          {/* Skills */}
          <section>
             <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="wrench" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Skills</h2>
             <div className="mt-2 flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill.id} className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{backgroundColor: themeColor}}>{skill.name}</span>
                ))}
             </div>
          </section>
          {/* Education */}
          <section>
             <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="graduation-cap" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Education</h2>
             {education.map(edu => (
                 <div key={edu.id} className="mt-2 text-sm">
                     <h3 className="font-bold">{edu.institution}</h3>
                     <p className="text-gray-700">{edu.degree}</p>
                     <p className="text-gray-500 text-xs">{edu.startDate} - {edu.endDate}</p>
                 </div>
             ))}
          </section>
        </div>

        {/* Right Column */}
        <div className="col-span-2 space-y-6">
          {/* Summary */}
          <section>
            <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="file-text" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Profile</h2>
            <p className="mt-2 text-gray-700 text-sm">{summary}</p>
          </section>
          {/* Experience */}
          <section>
            <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="briefcase" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Experience</h2>
            <div className="mt-2 border-l-2 pl-4 space-y-4" style={{borderColor: themeColor}}>
                {workExperience.map(exp => (
                    <div key={exp.id} className="relative">
                        <div className="absolute -left-5 top-1 w-3 h-3 rounded-full" style={{backgroundColor: themeColor}}></div>
                        <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                        <h3 className="font-bold">{exp.role} <span className="font-normal text-gray-600">at {exp.company}</span></h3>
                        <div className="mt-1 text-sm">{renderDescription(exp.description)}</div>
                    </div>
                ))}
            </div>
          </section>
          {/* Projects */}
          {projects.length > 0 && (
            <section>
                <h2 className="text-lg font-bold uppercase flex items-center"><Icon name="lightbulb" className="w-5 h-5 mr-2" style={{color: themeColor}}/> Projects</h2>
                <div className="mt-2 space-y-2">
                {projects.map((proj) => (
                    <div key={proj.id}>
                        <h3 className="font-bold">{proj.name}</h3>
                        <p className="text-gray-700 text-sm">{proj.description}</p>
                    </div>
                ))}
                </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
