
export type Verdict = 'REAL' | 'FAKE';

export interface AnalysisResult {
  verdict: Verdict;
  confidence: number;
  explanation: string;
}
