export type CityId = 'mumbai' | 'delhi' | 'bengaluru' | 'chennai' | 'kolkata';

export type AQICategory = 
  | 'Good' 
  | 'Moderate' 
  | 'Unhealthy for Sensitive Groups' 
  | 'Unhealthy' 
  | 'Very Unhealthy' 
  | 'Severe';

export interface CityInfo {
  id: CityId;
  name: string;
  state: string;
  coordinates: [number, number]; // [lat, lon]
  climateZone: string;
  elevation: string;
  description: string;
  tagline: string;
  monsoonPeriod: string;
  defaultCondition: string;
}

export interface ClimateRecord {
  id: string;
  date: string; // YYYY-MM-DD
  cityId: CityId;
  cityName: string;
  state: string;
  tempMax: number;
  tempMin: number;
  tempAvg: number;
  humidity: number; // percentage (0-100)
  rainfall: number; // mm
  windSpeed: number; // km/h
  aqi: number; // 0-500
  aqiCategory: AQICategory;
  pressure: number; // hPa
  cloudCover: number; // percentage (0-100)
  uvIndex: number;
  condition: string;
}

export interface ClimateAdvisory {
  id: string;
  type: 'umbrella' | 'heat' | 'humidity' | 'cold' | 'aqi';
  title: string;
  recommendation: string;
  triggerCondition: string;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  icon: string;
  badgeLabel: string;
}

export interface CityClimateSnapshot {
  city: CityInfo;
  latest: ClimateRecord;
  stats: {
    avgTempYear: number;
    maxTempYear: number;
    minTempYear: number;
    totalAnnualRainfall: number;
    avgAqiYear: number;
    prevDayTempDelta: number;
    prevDayRainDelta: number;
  };
  aiInsightQuote: string;
  advisories: ClimateAdvisory[];
}

export interface ForecastDay {
  date: string;
  dayLabel: string;
  isHistorical: boolean;
  tempMax: number;
  tempMin: number;
  tempAvg: number;
  rainfall: number;
  humidity: number;
  aqi: number;
  condition: string;
  advisories?: ClimateAdvisory[];
}

export interface ClimateTrendDataPoint {
  date: string;
  tempAvg: number;
  tempMax: number;
  tempMin: number;
  rainfall: number;
  humidity: number;
  aqi: number;
  windSpeed: number;
  pressure: number;
}

export type TrendTimeframe = '7d' | '30d' | '3m' | '1y';
export type MetricType = 'temperature' | 'rainfall' | 'humidity' | 'aqi';

export interface PredictionDataPoint {
  date: string;
  dayLabel: string;
  predictedValue: number;
  lowerBound95: number;
  upperBound95: number;
  historicalBaseline: number;
}

export interface PredictionResult {
  cityId: CityId;
  cityName: string;
  targetMetric: 'temperature' | 'rainfall';
  horizonDays: 7 | 14 | 30;
  generatedAt: string;
  forecastData: PredictionDataPoint[];
  modelMetrics: {
    mae: number;
    rmse: number;
    r2: number;
    modelType: string;
    trainingWindow: string;
    status: string;
    isDemo: boolean;
  };
  keyTakeaway: string;
  advisories: ClimateAdvisory[];
}

export interface ScenarioInputs {
  tempDelta: number; // -5 to +5 °C
  humidityDelta: number; // -20 to +20 %
  rainfallDelta: number; // -50 to +50 %
  windDelta: number; // -10 to +10 km/h
  cloudDelta: number; // -30 to +30 %
}

export interface ScenarioResult {
  cityId: CityId;
  cityName: string;
  baseline: ClimateRecord;
  simulated: {
    tempAvg: number;
    tempMax: number;
    humidity: number;
    rainfall: number;
    windSpeed: number;
    aqi: number;
    aqiCategory: AQICategory;
    heatIndex: number;
    evaporationRate: number;
  };
  deltas: {
    temp: number;
    humidity: number;
    rainfall: number;
    windSpeed: number;
    aqi: number;
  };
  narrative: string;
  riskAssessment: {
    heatStress: 'Low' | 'Moderate' | 'High' | 'Extreme';
    airQualityRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
    floodDroughtRisk: 'Drought Tendency' | 'Normal Balance' | 'Excess Runoff' | 'Urban Flash Flood';
  };
  advisories: ClimateAdvisory[];
}

export interface AIInsight {
  id: string;
  category: 'temperature' | 'rainfall' | 'aqi' | 'seasonal';
  title: string;
  summary: string;
  detailedAnalysis: string;
  supportingStat: {
    label: string;
    value: string;
    change?: string;
    isPositive?: boolean;
  };
  trendIndicator: 'increasing' | 'decreasing' | 'cyclic' | 'stable';
  severity: 'normal' | 'notice' | 'critical';
  relevantCities: CityId[];
}

export type NavigationPage = 
  | 'dashboard' 
  | 'map' 
  | 'prediction' 
  | 'scenario' 
  | 'historical' 
  | 'insights';
