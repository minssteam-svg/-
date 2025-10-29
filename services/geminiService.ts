
import { GoogleGenAI, Type } from '@google/genai';
import type { PatientInput, Prediction, PatientData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper function to get a few random examples from the dataset
const getFewShotExamples = (dataset: PatientData[], count: number = 3): string => {
  const shuffled = dataset.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  return selected.map(d => 
    `입력: ${JSON.stringify(Object.fromEntries(Object.entries(d).filter(([key]) => key !== 'OUTCOME')))} => 결과: ${d.OUTCOME}`
  ).join('\n');
};


export const predictPostoperativeStatus = async (
  patientInput: PatientInput,
  fullDataset: PatientData[]
): Promise<Prediction | null> => {
  try {
    const fewShotExamples = getFewShotExamples(fullDataset);

    const prompt = `
      당신은 수술 후 환자 데이터 분석 전문가입니다. 주어진 환자 데이터를 바탕으로 퇴원 결정을 예측해주세요.
      결과는 세 가지 중 하나입니다: 'A' (귀가), 'S' (일반 병동), 'I' (집중 치료실).

      다음은 데이터 예시입니다:
      ${fewShotExamples}

      이제 다음 새로운 환자 데이터에 대한 퇴원 결정을 예측해주세요.
      환자 데이터: ${JSON.stringify(patientInput)}

      결과는 반드시 지정된 JSON 형식으로 제공해야 합니다. 예측에 대한 간단한 한글 설명을 포함해주세요.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prediction: {
              type: Type.STRING,
              description: "예측 결과 ('A', 'S', 또는 'I').",
            },
            explanation: {
              type: Type.STRING,
              description: '예측에 대한 간단한 한글 설명.',
            },
          },
          required: ['prediction', 'explanation'],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as Prediction;

    if (['A', 'S', 'I'].includes(result.prediction)) {
      return result;
    } else {
      console.error('Invalid prediction value received:', result.prediction);
      return null;
    }

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Gemini API 호출 중 오류가 발생했습니다.');
  }
};
