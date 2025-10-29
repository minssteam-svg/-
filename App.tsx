
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import DataSummary from './components/DataSummary';
import { predictPostoperativeStatus } from './services/geminiService';
import type { PatientData, PatientInput, Prediction } from './types';
import { CSV_DATA, INITIAL_PATIENT_INPUT } from './constants';

// Helper function to parse CSV data
const parseCSV = (csvString: string): PatientData[] => {
  const lines = csvString.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim()) as (keyof PatientData)[];
  
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    return headers.reduce((obj, header, index) => {
      obj[header] = values[index];
      return obj;
    }, {} as PatientData);
  });
};

const App: React.FC = () => {
  const [patientInput, setPatientInput] = useState<PatientInput>(INITIAL_PATIENT_INPUT);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fullDataset = useMemo(() => parseCSV(CSV_DATA), []);

  const handleInputChange = useCallback((field: keyof PatientInput, value: string) => {
    setPatientInput(prev => ({ ...prev, [field]: value }));
  }, []);

  const handlePredict = async () => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await predictPostoperativeStatus(patientInput, fullDataset);
      if (result) {
        setPrediction(result);
      } else {
        setError('예측 결과를 받아오지 못했습니다. 다시 시도해주세요.');
      }
    } catch (err) {
      console.error(err);
      setError('예측 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-2xl shadow-lg">
             <h2 className="text-2xl font-bold mb-4 text-cyan-400">환자 데이터 입력</h2>
            <PredictionForm 
              patientInput={patientInput}
              onInputChange={handleInputChange}
              onSubmit={handlePredict}
              isLoading={isLoading}
            />
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center">
             <h2 className="text-2xl font-bold mb-4 text-cyan-400">AI 예측 결과</h2>
            <PredictionResult prediction={prediction} isLoading={isLoading} error={error} />
          </div>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-cyan-400">데이터셋 요약</h2>
            <DataSummary data={fullDataset} />
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>본 애플리케이션은 의료적 진단을 대체할 수 없으며, 참고용으로만 사용되어야 합니다.</p>
      </footer>
    </div>
  );
};

export default App;
