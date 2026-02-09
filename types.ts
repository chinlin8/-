
export interface AircraftData {
  modelName: string;
  manufacturer: string;
  type: string;
  shortDescription: string;
  keyFeatures: string[];
  identificationTips: {
    wings: string;
    engines: string;
    tail: string;
    fuselage: string;
    other: string;
  };
  specifications: {
    range: string;
    cruiseSpeed: string;
    capacity: string;
    wingspan: string;
  };
  historicalContext: string;
  funFacts: string[];
  imageUrl?: string;
}

export enum LoadingStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
