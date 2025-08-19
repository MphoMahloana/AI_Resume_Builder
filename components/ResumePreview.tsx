
import React, { useRef } from 'react';
import { ResumeData, TemplateId, CustomizationOptions } from '../types';
import { TEMPLATES } from '../constants';

// Make sure jsPDF, html2canvas and htmlToDocx are available globally from index.html
declare const jspdf: any;
declare const html2canvas: any;
declare const htmlToDocx: any;

interface ResumePreviewProps {
  resumeData: ResumeData;
  templateId: TemplateId;
  customization: CustomizationOptions;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ resumeData, templateId, customization }) => {
  const ActiveTemplateComponent = TEMPLATES.find(t => t.id === templateId)?.component;
  const resumeContentRef = useRef<HTMLDivElement>(null);

  const handleExport = async (format: 'pdf' | 'docx' | 'html') => {
    const element = resumeContentRef.current;
    if (!element) return;
    
    const fileName = `${resumeData.personalDetails.fullName.replace(' ', '_')}_Resume`;

    if (format === 'pdf') {
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jspdf.jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${fileName}.pdf`);
    } else if (format === 'docx') {
        const content = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Resume</title></head><body>${element.innerHTML}</body></html>`;
        const fileBuffer = await htmlToDocx.asBlob(content);
        const url = URL.createObjectURL(fileBuffer);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.docx`;
        a.click();
        URL.revokeObjectURL(url);

    } else if (format === 'html') {
        const content = element.innerHTML;
        const blob = new Blob([`<html><head><title>Resume</title><script src="https://cdn.tailwindcss.com"></script></head><body><div class="p-8">${content}</div></body></html>`], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.html`;
        a.click();
        URL.revokeObjectURL(url);
    }
  };

  if (!ActiveTemplateComponent) {
    return <div className="text-red-500">Template not found!</div>;
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-lg h-full flex flex-col">
        <div className="flex justify-end items-center mb-4 p-2 border-b">
            <span className="text-sm font-medium mr-3">Export:</span>
            <div className="flex space-x-2">
                <button onClick={() => handleExport('pdf')} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-600" title="Export as PDF">
                    <i data-lucide="file-type-pdf" className="w-5 h-5"></i>
                </button>
                 <button onClick={() => handleExport('docx')} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-600" title="Export as DOCX">
                    <i data-lucide="file-type-doc" className="w-5 h-5"></i>
                </button>
                 <button onClick={() => handleExport('html')} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-600" title="Export as HTML">
                    <i data-lucide="file-code" className="w-5 h-5"></i>
                </button>
            </div>
        </div>
        <div className="flex-grow overflow-auto p-2 bg-gray-50" style={{maxHeight: 'calc(100vh - 250px)'}}>
            <div ref={resumeContentRef} className="bg-white shadow-sm p-4 sm:p-8">
                <ActiveTemplateComponent resumeData={resumeData} customization={customization} />
            </div>
        </div>
    </div>
  );
};

export default ResumePreview;
