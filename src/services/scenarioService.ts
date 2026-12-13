import type { CityId, ScenarioInputs, ScenarioResult, AQICategory } from '../types/climate';
import { climateDataService } from './climateDataService';
import { getAQICategory } from '../data/historicalClimateData';
import { advisoryService } from './advisoryService';

class ScenarioService {
  public simulateScenario(cityId: CityId, inputs: ScenarioInputs): ScenarioResult {
    const latest = climateDataService.getLatestRecord(cityId);

    const simTemp = Math.round((latest.tempAvg + inputs.tempDelta) * 10) / 10;
    const simTempMax = Math.round((latest.tempMax + inputs.tempDelta * 1.1) * 10) / 10;
    const simTempMin = Math.round((latest.tempMin + inputs.tempDelta * 0.9) * 10) / 10;
    const simHum = Math.min(100, Math.max(15, Math.round(latest.humidity + inputs.humidityDelta)));
    
    const rainMultiplier = 1 + (inputs.rainfallDelta / 100);
    const simRain = Math.max(0, Math.round(latest.rainfall * rainMultiplier * 10) / 10);
    
    const simWind = Math.max(1, Math.round((latest.windSpeed + inputs.windDelta) * 10) / 10);

    const windRatio = simWind / Math.max(1, latest.windSpeed);
    const dispersionFactor = 1 / Math.pow(windRatio, 0.4);

    const rainDeltaMm = simRain - latest.rainfall;
    const scavengingFactor = rainDeltaMm > 0 ? Math.max(0.4, 1 - (rainDeltaMm / 40) * 0.4) : 1 + Math.abs(rainDeltaMm) / 50 * 0.2;

    const thermalFactor = inputs.tempDelta > 2 ? 1 + (inputs.tempDelta - 2) * 0.03 : 1;

    const rawSimAqi = Math.round(latest.aqi * dispersionFactor * scavengingFactor * thermalFactor);
    const simAqi = Math.max(15, Math.min(500, rawSimAqi));
    const simAqiCategory: AQICategory = getAQICategory(simAqi);

    const heatIndex = this.calculateHeatIndex(simTemp, simHum);
    const evaporationRate = Math.round((0.15 + (simTemp / 30) * 0.35 * (1 - simHum / 100) * (simWind / 10)) * 100) / 100;

    const deltas = {
      temp: Math.round((simTemp - latest.tempAvg) * 10) / 10,
      humidity: simHum - latest.humidity,
      rainfall: Math.round((simRain - latest.rainfall) * 10) / 10,
      windSpeed: Math.round((simWind - latest.windSpeed) * 10) / 10,
      aqi: simAqi - latest.aqi,
    };

    const heatStress =
      heatIndex > 42 ? 'Extreme' : heatIndex > 36 ? 'High' : heatIndex > 30 ? 'Moderate' : 'Low';
    
    const airQualityRisk =
      simAqi > 250 ? 'Severe' : simAqi > 150 ? 'High' : simAqi > 100 ? 'Moderate' : 'Low';

    const floodDroughtRisk =
      inputs.rainfallDelta > 30 && latest.rainfall > 30
        ? 'Urban Flash Flood'
        : inputs.rainfallDelta > 15
        ? 'Excess Runoff'
        : inputs.rainfallDelta < -25
        ? 'Drought Tendency'
        : 'Normal Balance';

    const narrative = this.buildNarrative(inputs, deltas, heatStress, simAqiCategory);

    // Rule-based advisories for simulated scenario
    const advisories = advisoryService.generateAdvisories({
      tempAvg: simTemp,
      tempMax: simTempMax,
      tempMin: simTempMin,
      rainfall: simRain,
      humidity: simHum,
      aqi: simAqi,
      rainProbability: simRain > 5 ? 85 : simRain > 0 ? 50 : 10,
    });

    return {
      cityId,
      cityName: latest.cityName,
      baseline: latest,
      simulated: {
        tempAvg: simTemp,
        tempMax: simTempMax,
        humidity: simHum,
        rainfall: simRain,
        windSpeed: simWind,
        aqi: simAqi,
        aqiCategory: simAqiCategory,
        heatIndex,
        evaporationRate,
      },
      deltas,
      narrative,
      riskAssessment: {
        heatStress,
        airQualityRisk,
        floodDroughtRisk,
      },
      advisories,
    };
  }

  public getComparisonProjection(cityId: CityId, inputs: ScenarioInputs) {
    const latest = climateDataService.getLatestRecord(cityId);
    const data = [];

    for (let i = 0; i < 7; i++) {
      const dayLabel = i === 0 ? 'Day 1' : `Day ${i + 1}`;
      const baseTemp = Math.round((latest.tempAvg + Math.sin(i * 0.7) * 0.8) * 10) / 10;
      const simTemp = Math.round((baseTemp + inputs.tempDelta * (1 + i * 0.05)) * 10) / 10;

      const baseRain = Math.max(0, Math.round((latest.rainfall + Math.cos(i * 0.9) * 3) * 10) / 10);
      const simRain = Math.max(0, Math.round((baseRain * (1 + inputs.rainfallDelta / 100)) * 10) / 10);

      const baseAqi = latest.aqi;
      const windMultiplier = (latest.windSpeed + inputs.windDelta) / Math.max(1, latest.windSpeed);
      const simAqi = Math.max(20, Math.round(baseAqi / Math.pow(windMultiplier, 0.4)));

      data.push({
        day: dayLabel,
        baselineTemp: baseTemp,
        simulatedTemp: simTemp,
        baselineRain: baseRain,
        simulatedRain: simRain,
        baselineAqi: baseAqi,
        simulatedAqi: simAqi,
      });
    }

    return data;
  }

  private calculateHeatIndex(tempC: number, hum: number): number {
    const T = (tempC * 9) / 5 + 32;
    const R = hum;
    const hiF =
      -42.379 +
      2.04901523 * T +
      10.14333127 * R -
      0.22475541 * T * R -
      0.00683783 * T * T -
      0.05481717 * R * R +
      0.00122874 * T * T * R +
      0.00085282 * T * R * R -
      0.00000199 * T * T * R * R;
    const hiC = ((hiF - 32) * 5) / 9;
    return Math.round(Math.max(tempC, hiC) * 10) / 10;
  }

  private buildNarrative(
    inputs: ScenarioInputs,
    deltas: { temp: number; humidity: number; rainfall: number; windSpeed: number; aqi: number },
    heatStress: string,
    aqiCat: AQICategory
  ): string {
    const parts: string[] = [];

    if (inputs.tempDelta > 0 && inputs.rainfallDelta < 0) {
      parts.push(`Your scenario projects an exacerbated thermal load (+${deltas.temp}°C) accompanied by a ${Math.abs(inputs.rainfallDelta)}% rainfall deficit.`);
    } else if (inputs.tempDelta < 0 && inputs.rainfallDelta > 0) {
      parts.push(`Simulating a cooler atmospheric regime (${deltas.temp}°C) with ${inputs.rainfallDelta}% enhanced convective precipitation.`);
    } else {
      parts.push(`Applying microclimate perturbations of ${deltas.temp >= 0 ? '+' : ''}${deltas.temp}°C temperature and ${inputs.rainfallDelta >= 0 ? '+' : ''}${inputs.rainfallDelta}% precipitation.`);
    }

    if (deltas.windSpeed < -2) {
      parts.push(`Reduced wind ventilation (+${deltas.aqi >= 0 ? '+' : ''}${deltas.aqi} AQI delta) shifts air quality into the ${aqiCat} bracket due to pollutant stagnation.`);
    } else if (deltas.windSpeed > 3) {
      parts.push(`Enhanced wind dispersion accelerates atmospheric cleansing, reducing particulate index to ${aqiCat}.`);
    }

    if (heatStress === 'High' || heatStress === 'Extreme') {
      parts.push(`Bio-meteorological heat index reaches elevated caution levels (${heatStress} Heat Stress Index).`);
    }

    return parts.join(' ');
  }
}

export const scenarioService = new ScenarioService();
