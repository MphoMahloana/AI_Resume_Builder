
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateContentWithRetry = async <T,>(
    prompt: string,
    jsonResponse: boolean = false
): Promise<string> => {
    try {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: jsonResponse ? { responseMimeType: 'application/json' } : {}
        });
        return result.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to get response from AI. Please check your API key and try again.");
    }
};

export const generateSummary = async (jobTitle: string, experience: string, skills: string): Promise<string> => {
    const prompt = `
    Act as a professional resume writer. Based on the following information, write a compelling and concise professional summary of 2-4 sentences.
    - Target Job Title: ${jobTitle}
    - Work Experience Summary: ${experience}
    - Key Skills: ${skills}
    `;
    return generateContentWithRetry(prompt);
};

export const enhanceDescription = async (description: string): Promise<string> => {
    const prompt = `
    Act as a professional resume writer. Rewrite the following job responsibility bullet points to be more impactful, using action verbs and quantifying results where possible. Ensure the output is a list of bullet points, each starting with a hyphen.
    Original points:
    ${description}
    `;
    return generateContentWithRetry(prompt);
};

export const checkAtsCompatibility = async (resumeText: string): Promise<string> => {
    const prompt = `
    Analyze the following resume text for Applicant Tracking System (ATS) compatibility. Provide a score from 0 to 100 and a brief, actionable list of suggestions for improvement, focusing on standard formatting, keyword usage, and clarity. Format the response as plain text, not JSON.
    Resume text:
    ---
    ${resumeText}
    ---
    `;
    return generateContentWithRetry(prompt);
};

export const matchJobDescription = async (resumeText: string, jobDescription: string): Promise<{ matchScore: number; missingKeywords: string[]; suggestions: string[] }> => {
    const prompt = `
    Compare the following resume against the provided job description. 
    1.  Provide a percentage match score (0-100).
    2.  List the top 5 most important keywords/skills from the job description that are missing from the resume.
    3.  Suggest 3 specific, actionable ways the resume could be tailored to better match this job.

    Resume:
    ---
    ${resumeText}
    ---
    Job Description:
    ---
    ${jobDescription}
    ---

    Respond ONLY with a valid JSON object with the keys "matchScore" (number), "missingKeywords" (array of strings), and "suggestions" (array of strings).
    `;

    const responseText = await generateContentWithRetry(prompt, true);
    try {
        // Clean the response to ensure it's valid JSON
        const cleanedJsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanedJsonString);
    } catch (e) {
        console.error("Failed to parse JSON from Gemini:", e, "Raw response:", responseText);
        throw new Error("Received an invalid format from the AI for job matching.");
    }
};

// A helper to convert ResumeData object to plain text for analysis
export const resumeDataToText = (data: ResumeData): string => {
    let text = ``;
    text += `${data.personalDetails.fullName}\n`;
    text += `${data.personalDetails.jobTitle}\n`;
    text += `${data.personalDetails.email} | ${data.personalDetails.phone} | ${data.personalDetails.website}\n\n`;

    text += `SUMMARY\n${data.summary}\n\n`;

    text += `WORK EXPERIENCE\n`;
    data.workExperience.forEach(exp => {
        text += `${exp.role} at ${exp.company} (${exp.startDate} - ${exp.endDate})\n`;
        text += `${exp.description}\n\n`;
    });

    text += `EDUCATION\n`;
    data.education.forEach(edu => {
        text += `${edu.degree}, ${edu.institution} (${edu.startDate} - ${edu.endDate})\n\n`;
    });

    text += `SKILLS\n`;
    text += data.skills.map(s => s.name).join(', ') + '\n\n';

    text += `PROJECTS\n`;
    data.projects.forEach(proj => {
        text += `${proj.name}\n${proj.description}\n\n`;
    });

    return text;
};
