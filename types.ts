
// FIX: Import `ReactElement` from 'react' to make JSX-related types available
// and use `ReactElement` for the icon property to fix "Cannot find namespace 'JSX'" error.
import type { ReactElement } from 'react';

export interface PatientData {
  'L-CORE': string;
  'L-SURF': string;
  'L-O2': string;
  'L-BP': string;
  'SURF-STBL': string;
  'CORE-STBL': string;
  'BP-STBL': string;
  'COMFORT': string;
  'OUTCOME': string;
}

export type PatientInput = Omit<PatientData, 'OUTCOME'>;

export type Outcome = 'A' | 'S' | 'I';

export interface Prediction {
  prediction: Outcome;
  explanation: string;
}

export interface OutcomeDetails {
  label: string;
  description: string;
  color: string;
  bgColor: string;
  icon: ReactElement;
}
