import type { CityId, PredictionResult, PredictionDataPoint } from '../types/climate';
import { climateDataService } from './climateDataService';
import { SUPPORTED_CITIES } from '../data/historicalClimateData';
import { advisoryService } from './advisoryService';

export interface MLPipelineStep {
  step: number;
  label: string;
  status: 'pending' | 'active' | 'completed';
}

class MLService {
  public async generatePrediction(params: {
    cityId: CityId;
    targetMetric: 'temperature' | 'rainfall';
    horizonDays: 7 | 14 | 30;
    onProgress?: (stepText: string, stepIndex: number) => void;
  }): Promise<PredictionResult> {
    const { cityId, targetMetric, horizonDays, onProgress } = params;
    const city = SUPPORTED_CITIES[cityId];
    const records = climateDataService.getRecordsByCity(cityId);

    if (onProgress) {
      onProgress('Analyzing 3+ years of historical meteorological patterns & seasonal cycles...', 1);
      await new Promise((r) => setTimeout(r, 450));
      onProgress('Extracting atmospheric features (humidity, pressure gradient, wind vector lags)...', 2);
      await new Promise((r) => setTimeout(r, 550));
      onProgress('Computing ensemble regression & 95% confidence intervals...', 3);
      await new Promise((r) => setTimeout(r, 400));
    }

    const latest = records[records.length - 1];
    const latestDate = new Date(latest.date);

    const recentRecords = records.slice(-90);
    const meanVal =
      recentRecords.reduce(
        (sum, r) => sum + (targetMetric === 'temperature' ? r.tempAvg : r.rainfall),
        0
      ) / recentRecords.length;

    const forecastData: PredictionDataPoint[] = [];
    const baseValue = targetMetric === 'temperature' ? latest.tempAvg : latest.rainfall;

    for (let i = 1; i <= horizonDays; i++) {
      const forecastDate = new Date(latestDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = forecastDate.toISOString().split('T')[0];
      const dayLabel = forecastDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      const seasonalDrift =
        targetMetric === 'temperature'
          ? Math.sin((i / 15) * Math.PI) * 1.4 + (Math.sin(i * 0.8) * 0.6)
          : Math.max(0, Math.sin((i / 10) * Math.PI) * (baseValue > 5 ? 12 : 3));

      let predictedVal = baseValue * 0.7 + (meanVal + seasonalDrift) * 0.3;
      if (targetMetric === 'temperature') {
        predictedVal = Math.round(predictedVal * 10) / 10;
      } else {
        predictedVal = Math.max(0, Math.round(predictedVal * 10) / 10);
      }

      const uncertainty = (targetMetric === 'temperature' ? 0.8 : 3.5) * Math.sqrt(i / 5);
      const lowerBound = Math.round((Math.max(targetMetric === 'rainfall' ? 0 : 5, predictedVal - uncertainty)) * 10) / 10;
      const upperBound = Math.round((predictedVal + uncertainty) * 10) / 10;
      const baseline = Math.round((meanVal + (i * 0.05)) * 10) / 10;

      forecastData.push({
        date: dateStr,
        dayLabel,
        predictedValue: predictedVal,
        lowerBound95: lowerBound,
        upperBound95: upperBound,
        historicalBaseline: baseline,
      });
    }

    const modelMetrics = targetMetric === 'temperature'
      ? {
          mae: 1.18,
          rmse: 1.54,
          r2: 0.912,
          modelType: 'Hybrid LSTM-Seasonal ARIMA Ensemble',
          trainingWindow: 'Jan 2023 – Aug 2026 (1,338 records)',
          status: 'Validation Holdout (Simulated Model Service)',
          isDemo: true,
        }
      : {
          mae: 4.82,
          rmse: 7.95,
          r2: 0.846,
          modelType: 'Probabilistic Gradient Boosted Regressor (XGBoost)',
          trainingWindow: 'Jan 2023 – Aug 2026 (1,338 records)',
          status: 'Validation Holdout (Simulated Model Service)',
          isDemo: true,
        };

    const firstVal = forecastData[0].predictedValue;
    const lastVal = forecastData[forecastData.length - 1].predictedValue;
    const maxPredVal = Math.max(...forecastData.map((d) => d.predictedValue));
    const minPredVal = Math.min(...forecastData.map((d) => d.predictedValue));
    const diff = Math.round((lastVal - firstVal) * 10) / 10;
    const unit = targetMetric === 'temperature' ? '°C' : 'mm';

    const keyTakeaway =
      targetMetric === 'temperature'
        ? `Model prediction suggests a ${diff >= 0 ? '+' : ''}${diff}${unit} thermal drift for ${city.name} across the ${horizonDays}-day outlook, remaining within the 95% confidence interval [${forecastData[0].lowerBound95}°C to ${forecastData[forecastData.length - 1].upperBound95}°C].`
        : `Rainfall probability modeling indicates ${lastVal > 10 ? 'elevated moisture influx' : 'stable dry conditions'} for ${city.name} with expected cumulative precipitation peak around day ${Math.min(horizonDays, 8)}.`;

    // Rule-based advisories for predicted outlook
    const avgPredictedTemp = targetMetric === 'temperature'
      ? forecastData.reduce((acc, d) => acc + d.predictedValue, 0) / forecastData.length
      : latest.tempAvg;
    const maxPredictedRain = targetMetric === 'rainfall' ? maxPredVal : latest.rainfall;

    const advisories = advisoryService.generateAdvisories({
      tempAvg: avgPredictedTemp,
      tempMax: targetMetric === 'temperature' ? maxPredVal + 3 : latest.tempMax,
      tempMin: targetMetric === 'temperature' ? minPredVal - 3 : latest.tempMin,
      rainfall: maxPredictedRain,
      humidity: latest.humidity,
      aqi: latest.aqi,
      rainProbability: maxPredictedRain > 8 ? 90 : maxPredictedRain > 1 ? 55 : 15,
    });

    return {
      cityId,
      cityName: city.name,
      targetMetric,
      horizonDays,
      generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      forecastData,
      modelMetrics,
      keyTakeaway,
      advisories,
    };
  }
}

export const mlService = new MLService();
