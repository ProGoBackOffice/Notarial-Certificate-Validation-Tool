import React, { useState, useCallback } from 'react';
import { analyzeCertificate } from './services/geminiService';
import { US_STATES } from './constants';
import FileUpload from './components/FileUpload';
import LocationSelector from './components/LocationSelector';
import ResultsDisplay from './components/ResultsDisplay';
import { SpinnerIcon } from './components/icons/SpinnerIcon';
import { DocumentIcon } from './components/icons/DocumentIcon';
import { WarningIcon } from './components/icons/WarningIcon';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string>(US_STATES[0].abbreviation);
  const [county, setCounty] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!file || !selectedState || !county) {
      setError('Please upload a certificate, select a state, and enter a county.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeCertificate(file, selectedState, county);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  }, [file, selectedState, county]);

  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setSelectedState(US_STATES[0].abbreviation);
    setCounty('');
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };

  const isFormComplete = file && selectedState && county;

  return (
    <div className="bg-brand-gray-900 text-brand-gray-100 font-sans p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <DocumentIcon className="w-10 h-10 text-brand-blue" />
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">AI Notarial Certificate Checker</h1>
          </div>
          <p className="text-md sm:text-lg text-brand-gray-200 max-w-2xl mx-auto">
            Upload a notarial certificate, specify the location, and our AI will analyze it for compliance with state and county regulations.
          </p>
        </header>

        <main className="bg-brand-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Input and Controls */}
            <div className="flex flex-col space-y-6">
              <FileUpload file={file} previewUrl={previewUrl} onFileChange={handleFileChange} />
              <LocationSelector
                selectedState={selectedState}
                onStateChange={setSelectedState}
                county={county}
                onCountyChange={setCounty}
              />
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-brand-gray-700">
                <button
                  onClick={handleAnalyze}
                  disabled={!isFormComplete || isLoading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-brand-blue-light disabled:bg-brand-gray-700 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-gray-800 focus:ring-brand-blue"
                >
                  {isLoading ? (
                    <>
                      <SpinnerIcon className="animate-spin w-5 h-5" />
                      Analyzing...
                    </>
                  ) : (
                    'Analyze Certificate'
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 bg-brand-gray-700 text-white font-semibold rounded-lg hover:bg-brand-gray-700/80 transition-colors duration-300"
                >
                  Start Over
                </button>
              </div>
            </div>

            {/* Right Column: Results */}
            <div className="bg-brand-gray-900 rounded-lg p-6 min-h-[400px] flex flex-col justify-center items-center relative overflow-hidden">
               {isLoading && (
                  <div className="absolute inset-0 bg-brand-gray-900/80 backdrop-blur-sm flex flex-col justify-center items-center z-10">
                    <SpinnerIcon className="animate-spin w-12 h-12 text-brand-blue mb-4" />
                    <p className="text-lg font-semibold text-white">AI Analysis in Progress</p>
                    <p className="text-brand-gray-200">Please wait a moment...</p>
                  </div>
              )}
              {error && (
                <div className="text-center text-red-400">
                  <WarningIcon className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Analysis Failed</h3>
                  <p>{error}</p>
                </div>
              )}
              {!isLoading && !error && analysisResult && (
                <ResultsDisplay analysis={analysisResult} />
              )}
              {!isLoading && !error && !analysisResult && (
                <div className="text-center text-brand-gray-200">
                  <DocumentIcon className="w-16 h-16 mx-auto mb-4 text-brand-gray-700" />
                  <h3 className="text-xl font-bold text-white">Awaiting Analysis</h3>
                  <p>Your certificate analysis will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;