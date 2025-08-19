
import React, { useState } from 'react';
import { ResumeData } from '../types';
import { checkAtsCompatibility, matchJobDescription, resumeDataToText } from '../services/geminiService';

interface AtsCheckerProps {
    resumeData: ResumeData;
}

type AnalysisResult = {
    ats?: string;
    match?: {
        matchScore: number;
        missingKeywords: string[];
        suggestions: string[];
    }
};

const AtsChecker: React.FC<AtsCheckerProps> = ({ resumeData }) => {
    const [jobDescription, setJobDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleAnalyze = async () => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const resumeText = resumeDataToText(resumeData);
            const atsPromise = checkAtsCompatibility(resumeText);
            const matchPromise = jobDescription.trim() 
                ? matchJobDescription(resumeText, jobDescription) 
                : Promise.resolve(undefined);

            const [atsResult, matchResult] = await Promise.all([atsPromise, matchPromise]);
            
            setResult({ ats: atsResult, match: matchResult });
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-700">ATS & Job Match Analysis</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Check your resume's compatibility with Applicant Tracking Systems (ATS) and match it against a specific job description.
                </p>
            </div>

            <div className="space-y-4">
                <label htmlFor="job-description" className="block text-sm font-medium text-gray-600">
                    Job Description (Optional)
                </label>
                <textarea
                    id="job-description"
                    rows={8}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Paste the job description here to get a match analysis..."
                    value={jobDescription}
                    onChange={e => setJobDescription(e.target.value)}
                />
            </div>
            
            <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="w-full flex justify-center items-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <><i data-lucide="loader-2" className="w-5 h-5 animate-spin mr-2"></i> Analyzing...</>
                ) : (
                    <><i data-lucide="scan-line" className="w-5 h-5 mr-2"></i> Run Analysis</>
                )}
            </button>

            {error && <div className="p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}

            {result && (
                <div className="space-y-6 pt-4 border-t">
                    {result.match && (
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <h3 className="font-bold text-lg text-gray-800 mb-2">Job Match Analysis</h3>
                            <div className="flex items-center space-x-4 mb-4">
                               <div className="text-5xl font-bold text-indigo-600">{result.match.matchScore}%</div>
                               <div className="text-gray-600">Match Score</div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-2">Missing Keywords:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {result.match.missingKeywords.map((kw, i) => <span key={i} className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{kw}</span>)}
                                </div>
                            </div>
                             <div className="mt-4">
                                <h4 className="font-semibold text-gray-700 mb-2">Suggestions for Improvement:</h4>
                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                                    {result.match.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                        </div>
                    )}
                    {result.ats && (
                         <div className="p-4 bg-gray-50 rounded-lg">
                            <h3 className="font-bold text-lg text-gray-800 mb-2">ATS Compatibility Report</h3>
                            <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700">{result.ats}</pre>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AtsChecker;
