
export interface NewsItem {
  id: string;
  title: string;
  timestamp: string;
  status: 'VERIFIED' | 'LEAKED' | 'DEVELOPING' | 'REDACTED';
  category: string;
  summary: string;
  tags: string[];
  hash: string;
  budget?: number;
}

export interface TargetDossier {
  id: string;
  name: string;
  alias: string;
  status: string;
  charges: string[];
  files: { name: string; cid: string }[];
  summary: string;
}

export interface LeakSubmission {
  id: string;
  target: string;
  category: string;
  message: string;
  timestamp: string;
  hash: string;
}

export interface EntityNode {
  id: string;
  label: string;
  type: 'PERSON' | 'ORG' | 'LOC' | 'EVENT';
  x: number;
  y: number;
}

export interface EntityLink {
  source: string;
  target: string;
  relation: string;
}
