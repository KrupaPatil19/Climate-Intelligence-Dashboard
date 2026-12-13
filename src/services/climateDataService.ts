import type { CityId, ClimateRecord, CityClimateSnapshot } from '../types/climate';
import { HISTORICAL_CLIMATE_RECORDS, SUPPORTED_CITIES, CITIES_LIST } from '../data/historicalClimateData';
import { advisoryService } from './advisoryService';

class ClimateDataService {
  private records: ClimateRecord[] = HISTORICAL_CLIMATE_RECORDS;

  public getAllRecords(): ClimateRecord[] {
    return this.records;
  }

  public getRecordsByCity(cityId: CityId): ClimateRecord[] {
    return this.records.filter((r) => r.cityId === cityId);
  }

  public getLatestRecord(cityId: CityId): ClimateRecord {
    const cityRecords = this.getRecordsByCity(cityId);
    return cityRecords[cityRecords.length - 1];
  }

  public getCitySnapshot(cityId: CityId): CityClimateSnapshot {
    const city = SUPPORTED_CITIES[cityId];
    const cityRecords = this.getRecordsByCity(cityId);
    const latest = cityRecords[cityRecords.length - 1];
    const prevDay = cityRecords[cityRecords.length - 2] || latest;

    const lastYearRecords = cityRecords.slice(-365);
    
    const sumTemp = lastYearRecords.reduce((acc, curr) => acc + curr.tempAvg, 0);
    const maxTemp = Math.max(...lastYearRecords.map((r) => r.tempMax));
    const minTemp = Math.min(...lastYearRecords.map((r) => r.tempMin));
    const totalRain = Math.round(lastYearRecords.reduce((acc, curr) => acc + curr.rainfall, 0));
    const sumAqi = lastYearRecords.reduce((acc, curr) => acc + curr.aqi, 0);

    const prevDayTempDelta = Math.round((latest.tempAvg - prevDay.tempAvg) * 10) / 10;
    const prevDayRainDelta = Math.round((latest.rainfall - prevDay.rainfall) * 10) / 10;

    const aiInsightQuote = this.generateHeroAIInsight(cityId, latest, prevDayTempDelta);

    const advisories = advisoryService.generateAdvisories({
      tempAvg: latest.tempAvg,
      tempMax: latest.tempMax,
      tempMin: latest.tempMin,
      rainfall: latest.rainfall,
      humidity: latest.humidity,
      aqi: latest.aqi,
      rainProbability: latest.rainfall > 5 ? 85 : latest.rainfall > 0 ? 50 : 15,
    });

    return {
      city,
      latest,
      stats: {
        avgTempYear: Math.round((sumTemp / lastYearRecords.length) * 10) / 10,
        maxTempYear: maxTemp,
        minTempYear: minTemp,
        totalAnnualRainfall: totalRain,
        avgAqiYear: Math.round(sumAqi / lastYearRecords.length),
        prevDayTempDelta,
        prevDayRainDelta,
      },
      aiInsightQuote,
      advisories,
    };
  }

  public getAllSnapshots(): CityClimateSnapshot[] {
    return (Object.keys(SUPPORTED_CITIES) as CityId[]).map((id) => this.getCitySnapshot(id));
  }

  public getDatasetSummary() {
    const totalRecords = this.records.length;
    const citiesCount = CITIES_LIST.length;
    const startDate = this.records[0]?.date || '2023-01-01';
    const endDate = this.records[this.records.length - 1]?.date || '2026-08-31';

    return {
      totalRecords,
      citiesCount,
      startDate,
      endDate,
      timeframeSpan: '3+ Years Historical Archive',
      engineVersion: 'ClimateAI Engine v2.4 (Ensemble ML)',
    };
  }

  public queryHistoricalRecords(params: {
    cityId?: CityId | 'all';
    year?: string;
    month?: string;
    searchQuery?: string;
    page?: number;
    pageSize?: number;
    sortBy?: keyof ClimateRecord;
    sortDirection?: 'asc' | 'desc';
  }) {
    const {
      cityId = 'all',
      year = 'all',
      month = 'all',
      searchQuery = '',
      page = 1,
      pageSize = 15,
      sortBy = 'date',
      sortDirection = 'desc',
    } = params;

    let filtered = this.records;

    if (cityId !== 'all') {
      filtered = filtered.filter((r) => r.cityId === cityId);
    }

    if (year !== 'all') {
      filtered = filtered.filter((r) => r.date.startsWith(year));
    }

    if (month !== 'all') {
      const monthPrefix = month.padStart(2, '0');
      filtered = filtered.filter((r) => r.date.split('-')[1] === monthPrefix);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (r) =>
          r.cityName.toLowerCase().includes(query) ||
          r.state.toLowerCase().includes(query) ||
          r.condition.toLowerCase().includes(query) ||
          r.date.includes(query) ||
          r.aqiCategory.toLowerCase().includes(query)
      );
    }

    filtered = [...filtered].sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }
      return sortDirection === 'asc'
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });

    const totalCount = filtered.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    const startIdx = (page - 1) * pageSize;
    const paginatedRecords = filtered.slice(startIdx, startIdx + pageSize);

    return {
      records: paginatedRecords,
      totalCount,
      totalPages,
      currentPage: page,
      pageSize,
    };
  }

  private generateHeroAIInsight(
    cityId: CityId,
    latest: ClimateRecord,
    tempDelta: number
  ): string {
    switch (cityId) {
      case 'mumbai':
        return latest.rainfall > 10
          ? `Historical patterns indicate intense coastal precipitation with stable marine boundary layer temperatures of ${latest.tempAvg}°C.`
          : `Analyzed patterns show moderate maritime humidity (${latest.humidity}%) with healthy sea-breeze dispersion and clean AQI (${latest.aqi}).`;
      case 'delhi':
        return latest.aqi > 200
          ? `Model pattern detection highlights severe winter boundary-layer stagnation with atmospheric haze and elevated AQI (${latest.aqi}).`
          : `Historical data indicates a continental temperature variance with ${latest.tempAvg}°C ambient average (${tempDelta >= 0 ? '+' : ''}${tempDelta}°C day-trend).`;
      case 'bengaluru':
        return `Highland Deccan plateau stability maintains comfortable ambient temperature at ${latest.tempAvg}°C and optimal air quality (${latest.aqi} AQI).`;
      case 'chennai':
        return latest.rainfall > 15
          ? `Bay of Bengal moisture convergence is driving tropical cloud bands with ${latest.rainfall}mm recorded precipitation.`
          : `Coromandel coastal equilibrium shows high relative humidity (${latest.humidity}%) and warm maritime thermal balance.`;
      case 'kolkata':
        return `Gangetic delta moisture inversion indicates sustained ${latest.humidity}% humidity with moderate tropical air currents.`;
    }
  }
}

export const climateDataService = new ClimateDataService();
