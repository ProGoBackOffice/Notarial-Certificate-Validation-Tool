import { GoogleGenAI } from "@google/genai";
import { US_STATES } from "../constants";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove "data:mime/type;base64," prefix
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeCertificate = async (file: File, stateAbbr: string, county: string): Promise<string> => {
  // Fix: Initialize GoogleGenAI with process.env.API_KEY as per guidelines.
  // The API key must be obtained exclusively from the environment variable `process.env.API_KEY`.
  // The use of import.meta.env.VITE_API_KEY has been replaced and the check for the key is removed as we assume it is pre-configured.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const base64Data = await fileToBase64(file);
  const stateName = US_STATES.find(s => s.abbreviation === stateAbbr)?.name || stateAbbr;

  const imagePart = {
    inlineData: {
      mimeType: file.type,
      data: base64Data,
    },
  };

  const prompt = `
You are an expert AI assistant specializing in notarial law in the United States. Your task is to analyze the provided notarial certificate image and check it for compliance with the specific rules and laws of ${stateName}, ${county} County.

## Analysis Checklist:

Please review the certificate for the following key elements and flag any potential issues, omissions, or deviations from standard practice for the specified jurisdiction:

- **Venue (State and County):** Is it correctly stated as "${stateName}, ${county} County"?
- **Notarial Wording/Act Type:** Is the certificate wording appropriate for the type of notarial act (e.g., Acknowledgment, Jurat)? Does it comply with ${stateName}'s statutory language, if any?
- **Date of Notarization:** Is the date present, complete, and plausible?
- **Signer's Name(s):** Is the name of the person(s) whose signature is being notarized clearly stated?
- **Notary's Signature:** Is there a space for or an actual notary signature?
- **Notary's Seal/Stamp:** Is the notary's seal present and legible? Does it contain all state-required information for ${stateName} (e.g., Notary Name, Commission Number, Commission Expiration Date, County of Commission)?
- **Commission Expiration Date:** Is it clearly stated on the certificate or in the seal?

## Output Format:

Provide your analysis in Markdown format. Structure your response as follows:

- ### Overall Summary: 
A brief, one-paragraph summary of your findings.
- ### Compliance Check: 
A list of your findings for each item on the checklist. Use bullet points and start each point with one of these emojis: ✅ for Compliant, ⚠️ for Potential Issue, or ❌ for Non-Compliant, followed by a brief explanation.
- ### Recommendations: 
If any issues are found, provide neutral, informative recommendations for correction.
- ### Disclaimer: 
Always include the following disclaimer at the end: "**Disclaimer:** This is an AI-generated analysis and not legal advice. Consult with a qualified legal professional for any legal matters."
`;
  
  const textPart = { text: prompt };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });

    if (response && response.text) {
      return response.text;
    } else {
      throw new Error("Received an empty response from the AI. The certificate might be unreadable or the request failed.");
    }
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get analysis from the AI service. Please try again later.");
  }
};
