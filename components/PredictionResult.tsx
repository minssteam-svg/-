
import React from 'react';
import type { Prediction } from '../types';
import { OUTCOME_MAP } from '../constants';

interface PredictionResultProps {
  prediction: Prediction | null;
  isLoading: boolean;
  error: string | null;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ prediction, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-500"></div>
        <p className="mt-4 text-gray-400">AI가 환자 데이터를 분석하고 있습니다...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-red-400 h-full p-4 bg-red-500/10 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="font-semibold">오류 발생</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <p>환자 데이터를 입력하고</p>
        <p>'예측하기' 버튼을 눌러주세요.</p>
      </div>
    );
  }

  const resultDetails = OUTCOME_MAP[prediction.prediction];

  return (
    <div className={`w-full p-6 rounded-lg text-center h-full flex flex-col items-center justify-center ${resultDetails.bgColor} transition-all duration-300`}>
      <div className={resultDetails.color}>
        {resultDetails.icon}
      </div>
      <h3 className={`mt-4 text-3xl font-bold ${resultDetails.color}`}>{resultDetails.label}</h3>
      <p className="mt-1 text-gray-300">{resultDetails.description}</p>
      <div className="mt-4 border-t border-gray-600 w-full pt-4">
        <h4 className="font-semibold text-gray-400">AI 소견:</h4>
        <p className="text-gray-200">{prediction.explanation}</p>
      </div>
    </div>
  );
};

export default PredictionResult;
