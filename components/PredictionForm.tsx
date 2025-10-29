
import React from 'react';
import type { PatientInput } from '../types';
import { FEATURE_MAP, FORM_OPTIONS } from '../constants';

interface PredictionFormProps {
  patientInput: PatientInput;
  onInputChange: (field: keyof PatientInput, value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PredictionForm: React.FC<PredictionFormProps> = ({ patientInput, onInputChange, onSubmit, isLoading }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(Object.keys(patientInput) as Array<keyof PatientInput>).map((key) => (
          <div key={key}>
            <label htmlFor={key} className="block text-sm font-medium text-gray-300 mb-1">
              {FEATURE_MAP[key]}
            </label>
            <select
              id={key}
              name={key}
              value={patientInput[key]}
              onChange={(e) => onInputChange(key, e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500 transition"
            >
              {FORM_OPTIONS[key].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              예측 중...
            </>
          ) : (
            '예측하기'
          )}
        </button>
      </div>
    </div>
  );
};

export default PredictionForm;
