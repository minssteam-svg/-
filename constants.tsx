
import React from 'react';
import type { PatientInput, Outcome, OutcomeDetails } from './types';

export const CSV_DATA = `
L-CORE,L-SURF,L-O2,L-BP,SURF-STBL,CORE-STBL,BP-STBL,COMFORT,OUTCOME
mid,low,excellent,mid,stable,stable,stable,15,A
mid,high,excellent,high,stable,stable,stable,10,S
high,low,excellent,high,stable,stable,mod-stable,10,A
mid,low,good,high,stable,unstable,mod-stable,15,S
mid,mid,excellent,high,stable,stable,stable,10,A
high,low,good,mid,stable,stable,unstable,15,S
mid,low,excellent,high,stable,stable,stable,05,S
high,mid,excellent,mid,unstable,unstable,stable,10,S
mid,high,good,mid,stable,stable,stable,10,S
mid,low,excellent,mid,unstable,stable,mod-stable,10,S
mid,mid,good,mid,stable,stable,stable,15,A
mid,low,good,high,stable,stable,mod-stable,10,S
high,high,excellent,high,unstable,stable,unstable,15,S
mid,high,good,mid,unstable,stable,mod-stable,10,A
mid,low,good,high,stable,stable,stable,10,A
high,high,excellent,high,unstable,unstable,unstable,10,S
low,high,good,high,stable,stable,mod-stable,15,A
mid,low,good,mid,stable,stable,stable,10,A
mid,mid,good,high,stable,stable,stable,10,A
mid,mid,good,mid,stable,stable,stable,15,A
low,low,excellent,high,stable,stable,stable,10,A
low,mid,excellent,mid,stable,stable,stable,10,S
mid,mid,good,mid,stable,stable,stable,15,A
mid,mid,good,mid,stable,stable,stable,10,A
high,high,good,mid,stable,stable,stable,10,S
mid,mid,good,mid,stable,stable,stable,10,A
low,mid,excellent,high,stable,stable,stable,10,A
high,mid,good,mid,stable,stable,mod-stable,10,A
low,mid,good,mid,stable,stable,stable,15,A
mid,low,good,mid,stable,stable,stable,10,A
mid,mid,excellent,high,stable,stable,stable,10,A
mid,mid,good,mid,unstable,stable,stable,15,S
mid,low,good,mid,stable,stable,stable,10,A
mid,high,excellent,mid,stable,stable,stable,10,A
mid,mid,excellent,mid,stable,stable,stable,10,A
low,low,good,mid,stable,stable,stable,15,A
mid,low,excellent,mid,stable,stable,stable,10,S
mid,low,excellent,mid,stable,stable,stable,10,A
mid,low,good,high,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,mid,excellent,high,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,15,A
mid,mid,good,high,stable,stable,stable,10,A
low,mid,excellent,mid,stable,stable,stable,15,A
mid,mid,excellent,mid,stable,stable,stable,10,A
mid,mid,good,mid,stable,stable,stable,10,A
mid,low,excellent,high,stable,stable,stable,10,A
low,mid,excellent,mid,stable,stable,stable,10,A
mid,low,good,mid,stable,stable,stable,10,A
mid,mid,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,unstable,stable,stable,10,I
mid,mid,excellent,mid,stable,stable,stable,15,A
mid,mid,excellent,mid,stable,stable,stable,10,A
mid,low,good,high,stable,stable,stable,15,A
mid,mid,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,high,good,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
low,mid,good,mid,stable,stable,stable,15,A
mid,mid,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,mid,good,mid,stable,stable,stable,10,A
mid,mid,excellent,mid,stable,stable,stable,10,A
high,mid,excellent,mid,unstable,stable,stable,10,A
mid,mid,good,mid,stable,stable,stable,15,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,low,good,high,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,A
low,low,excellent,mid,stable,stable,stable,15,A
mid,low,excellent,high,stable,stable,stable,10,A
mid,high,excellent,high,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,10,S
mid,mid,good,mid,stable,stable,stable,15,A
mid,low,excellent,mid,stable,stable,stable,10,A
mid,mid,good,high,stable,stable,stable,10,A
mid,low,excellent,mid,stable,stable,stable,15,A
low,low,excellent,mid,stable,stable,stable,10,A
mid,mid,good,mid,unstable,stable,stable,10,S
mid,mid,excellent,high,stable,stable,stable,10,A
mid,mid,good,mid,stable,stable,stable,10,A
mid,low,excellent,high,stable,stable,stable,15,A
mid,low,excellent,mid,stable,stable,stable,10,A
high,high,excellent,mid,unstable,stable,mod-stable,10,S
mid,low,excellent,mid,stable,stable,stable,10,A
`;

export const FEATURE_MAP: Record<keyof PatientInput, string> = {
  'L-CORE': '환자 중심 체온',
  'L-SURF': '환자 표면 체온',
  'L-O2': '산소 포화도',
  'L-BP': '최종 혈압',
  'SURF-STBL': '표면 온도 안정성',
  'CORE-STBL': '중심 체온 안정성',
  'BP-STBL': '혈압 안정성',
  'COMFORT': '환자 편안함 점수',
};

export const OUTCOME_MAP: Record<Outcome, OutcomeDetails> = {
  A: {
    label: '귀가 (A)',
    description: '환자가 안정되어 집으로 퇴원합니다.',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  S: {
    label: '일반 병동 (S)',
    description: '추가 관찰을 위해 일반 병동으로 이동합니다.',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  I: {
    label: '집중 치료실 (I)',
    description: '집중 치료가 필요하여 ICU로 이동합니다.',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
};

export const FORM_OPTIONS = {
    'L-CORE': ['low', 'mid', 'high'],
    'L-SURF': ['low', 'mid', 'high'],
    'L-O2': ['good', 'excellent', 'fair'],
    'L-BP': ['low', 'mid', 'high'],
    'SURF-STBL': ['stable', 'mod-stable', 'unstable'],
    'CORE-STBL': ['stable', 'mod-stable', 'unstable'],
    'BP-STBL': ['stable', 'mod-stable', 'unstable'],
    'COMFORT': ['05', '07', '10', '15']
};

export const INITIAL_PATIENT_INPUT: PatientInput = {
  'L-CORE': 'mid',
  'L-SURF': 'mid',
  'L-O2': 'excellent',
  'L-BP': 'mid',
  'SURF-STBL': 'stable',
  'CORE-STBL': 'stable',
  'BP-STBL': 'stable',
  'COMFORT': '10',
};
