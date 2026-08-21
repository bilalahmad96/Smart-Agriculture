export interface SensorData {
  soilMoisture: number; // %
  soilTemp: number; // °C
  soilPH: number; // pH 0-14
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  airTemp: number; // °C
  humidity: number; // %
  rainfall: number; // mm
  lightIntensity: number; // lux
  waterLevel: number; // %
  timestamp: string;
}

export interface HistoricalReading extends SensorData {
  timeLabel: string;
}

export interface SoilHealthScore {
  score: number; // 0 - 100
  status: 'Excellent' | 'Healthy' | 'Moderate' | 'Degraded';
  summary: string;
  recommendations: string[];
  breakdown: {
    moistureScore: number;
    phScore: number;
    tempScore: number;
    npkScore: number;
  };
}

export interface FarmAlert {
  id: string;
  type: 'moisture' | 'temp' | 'soil' | 'rain' | 'system';
  severity: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface CropMatch {
  id: string;
  name: string;
  category: string;
  suitability: number; // 0-100 %
  icon: string;
  description: string;
  idealPH: string;
  idealTemp: string;
  idealMoisture: string;
  idealNPK: string;
  season: string;
  waterReq: 'Low' | 'Moderate' | 'High';
  growthPeriod: string;
  reasons: string[];
}

export interface FarmField {
  id: string;
  name: string;
  crop: string;
  variety: string;
  plantingDate: string;
  soilType: string;
  areaAcres: number;
  irrigationType: string;
  sensorDeviceId: string;
  status: 'Healthy' | 'Needs Irrigation' | 'Soil Warning';
}

export interface DiseaseSample {
  id: string;
  name: string;
  crop: string;
  image: string;
  description: string;
}

export interface DiseaseAnalysisResult {
  diseaseName: string;
  cropAffected: string;
  confidence: number;
  severity: 'Low' | 'Moderate' | 'High' | 'Severe';
  symptoms: string[];
  organicTreatments: string[];
  chemicalTreatments: string[];
  preventiveMeasures: string[];
  disclaimer: string;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  role: 'Farmer' | 'Student' | 'Agronomist' | 'Researcher' | 'Tech Enthusiast';
  location: string;
  rating: number;
  usefulnessRating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  id: string;
  phoneNumber: string;
  fullName: string;
  age: number;
  role?: string;
  createdAt: string;
  verified: boolean;
  avatarColor?: string;
  farmLocation?: string;
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

