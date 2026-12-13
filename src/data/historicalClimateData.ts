import type { CityId, CityInfo, ClimateRecord, AQICategory } from '../types/climate';

export const SUPPORTED_CITIES: Record<CityId, CityInfo> = {
  mumbai: {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    coordinates: [19.0760, 72.8777],
    climateZone: 'Tropical Wet & Dry (Maritime)',
    elevation: '14 m',
    description: 'Coastal megacity influenced by the Arabian Sea with intense Southwest monsoon precipitation and moderate maritime temperatures.',
    tagline: 'Maritime Coastal Dynamic',
    monsoonPeriod: 'June — September',
    defaultCondition: 'Monsoon Clouds & Coastal Breeze',
  },
  delhi: {
    id: 'delhi',
    name: 'Delhi',
    state: 'National Capital Territory',
    coordinates: [28.6139, 77.2090],
    climateZone: 'Semi-Arid (Continental Extreme)',
    elevation: '216 m',
    description: 'Northern inland plain characterized by severe seasonal extremes, intense summer heatwaves, winter thermal inversions, and high particulate stagnation.',
    tagline: 'Continental Thermal Extremes',
    monsoonPeriod: 'July — August',
    defaultCondition: 'Atmospheric Haze & Warm Sun',
  },
  bengaluru: {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    coordinates: [12.9716, 77.5946],
    climateZone: 'Tropical Savanna (Highland)',
    elevation: '920 m',
    description: 'Elevated Deccan plateau ecosystem maintaining moderate temperatures year-round with frequent convective evening showers and high air quality.',
    tagline: 'Highland Plateau Temperate',
    monsoonPeriod: 'June — October',
    defaultCondition: 'Cool Highland Overcast',
  },
  chennai: {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    coordinates: [13.0827, 80.2707],
    climateZone: 'Tropical Wet & Dry (Coromandel)',
    elevation: '6 m',
    description: 'Southeastern coastal hub governed by the Bay of Bengal, receiving its peak cyclonic precipitation during the retreating Northeast monsoon.',
    tagline: 'Coromandel Tropical Oceanic',
    monsoonPeriod: 'October — December',
    defaultCondition: 'Tropical Humidity & Coastal Sun',
  },
  kolkata: {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    coordinates: [22.5726, 88.3639],
    climateZone: 'Tropical Wet & Dry (Deltaic)',
    elevation: '9 m',
    description: 'Gangetic delta zone marked by high atmospheric moisture, sultry summers, vigorous monsoon depressions, and gentle winter breezes.',
    tagline: 'Gangetic Delta High-Moisture',
    monsoonPeriod: 'June — September',
    defaultCondition: 'Humid Haze & River Mist',
  },
};

export const CITIES_LIST: CityInfo[] = Object.values(SUPPORTED_CITIES);

export function getAQICategory(aqi: number): AQICategory {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 200) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 300) return 'Unhealthy';
  if (aqi <= 400) return 'Very Unhealthy';
  return 'Severe';
}

// Generate realistic 3-year historical time series data (2023 to early 2026) deterministically
function generateHistoricalRecords(): ClimateRecord[] {
  const records: ClimateRecord[] = [];
  const startDate = new Date('2023-01-01');
  const endDate = new Date('2026-08-31');

  // Pseudo-random deterministic generator based on seed
  let seed = 42;
  const pseudoRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const cityConfigs: Record<CityId, {
    baseTemp: number;
    tempAmplitude: number;
    tempPeakDay: number; // Day of year for max temp
    baseHumidity: number;
    humidityMonsoonAmp: number;
    monsoonStartDay: number;
    monsoonEndDay: number;
    maxRainPeak: number;
    baseAqi: number;
    aqiWinterSpike: number;
    baseWind: number;
  }> = {
    mumbai: {
      baseTemp: 28,
      tempAmplitude: 4,
      tempPeakDay: 140, // May
      baseHumidity: 72,
      humidityMonsoonAmp: 20,
      monsoonStartDay: 155, // June 5
      monsoonEndDay: 270, // Sept 30
      maxRainPeak: 65,
      baseAqi: 75,
      aqiWinterSpike: 45,
      baseWind: 14,
    },
    delhi: {
      baseTemp: 26,
      tempAmplitude: 15, // High swing from 10°C to 42°C
      tempPeakDay: 150, // late May / June
      baseHumidity: 52,
      humidityMonsoonAmp: 30,
      monsoonStartDay: 180, // late June
      monsoonEndDay: 250, // early Sept
      maxRainPeak: 28,
      baseAqi: 130,
      aqiWinterSpike: 210, // Extreme winter smog up to 350-400
      baseWind: 9,
    },
    bengaluru: {
      baseTemp: 24,
      tempAmplitude: 5,
      tempPeakDay: 110, // April
      baseHumidity: 65,
      humidityMonsoonAmp: 18,
      monsoonStartDay: 150,
      monsoonEndDay: 290,
      maxRainPeak: 22,
      baseAqi: 52,
      aqiWinterSpike: 25,
      baseWind: 12,
    },
    chennai: {
      baseTemp: 29,
      tempAmplitude: 6,
      tempPeakDay: 145, // May
      baseHumidity: 70,
      humidityMonsoonAmp: 18,
      monsoonStartDay: 280, // Oct (Northeast Monsoon)
      monsoonEndDay: 350, // Dec
      maxRainPeak: 55,
      baseAqi: 68,
      aqiWinterSpike: 30,
      baseWind: 13,
    },
    kolkata: {
      baseTemp: 27,
      tempAmplitude: 7,
      tempPeakDay: 135, // May
      baseHumidity: 74,
      humidityMonsoonAmp: 18,
      monsoonStartDay: 160, // June 10
      monsoonEndDay: 275, // Oct 1
      maxRainPeak: 48,
      baseAqi: 95,
      aqiWinterSpike: 105,
      baseWind: 11,
    },
  };

  const dayMilliseconds = 24 * 60 * 60 * 1000;
  const totalDays = Math.round((endDate.getTime() - startDate.getTime()) / dayMilliseconds);

  for (let d = 0; d <= totalDays; d++) {
    const currentDate = new Date(startDate.getTime() + d * dayMilliseconds);
    const dateStr = currentDate.toISOString().split('T')[0];

    // Day of year calculation
    const startOfYear = new Date(currentDate.getFullYear(), 0, 0);
    const diff = currentDate.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diff / dayMilliseconds);

    const yearFactor = (currentDate.getFullYear() - 2023) * 0.15; // subtle climate trend shift

    (Object.keys(SUPPORTED_CITIES) as CityId[]).forEach((cityId) => {
      const cfg = cityConfigs[cityId];
      const city = SUPPORTED_CITIES[cityId];

      // Seasonal temperature wave
      const tempRadian = ((dayOfYear - cfg.tempPeakDay) / 365) * 2 * Math.PI;
      const seasonalTemp = cfg.baseTemp + cfg.tempAmplitude * Math.cos(tempRadian);
      const tempNoise = (pseudoRandom() - 0.5) * 3;
      const tempAvg = Math.round((seasonalTemp + tempNoise + yearFactor) * 10) / 10;
      const tempMax = Math.round((tempAvg + 3.5 + pseudoRandom() * 2) * 10) / 10;
      const tempMin = Math.round((tempAvg - 3.5 - pseudoRandom() * 2) * 10) / 10;

      // Monsoon Rain and Humidity
      let isMonsoon = false;
      let rainIntensity = 0;
      if (dayOfYear >= cfg.monsoonStartDay && dayOfYear <= cfg.monsoonEndDay) {
        isMonsoon = true;
        const monsoonMid = (cfg.monsoonStartDay + cfg.monsoonEndDay) / 2;
        const monsoonDist = Math.abs(dayOfYear - monsoonMid) / ((cfg.monsoonEndDay - cfg.monsoonStartDay) / 2);
        const monsoonFactor = Math.max(0, 1 - monsoonDist);
        if (pseudoRandom() > 0.35) {
          rainIntensity = pseudoRandom() * cfg.maxRainPeak * monsoonFactor * 1.5;
        }
      } else if (pseudoRandom() > 0.88) {
        // occasional off-season shower
        rainIntensity = pseudoRandom() * 6;
      }
      const rainfall = Math.round(rainIntensity * 10) / 10;

      // Humidity
      const monsoonHumidityBonus = isMonsoon ? cfg.humidityMonsoonAmp * (0.6 + pseudoRandom() * 0.4) : 0;
      const baseHum = cfg.baseHumidity + (rainIntensity > 5 ? 15 : 0);
      const humidity = Math.min(98, Math.max(25, Math.round(baseHum + monsoonHumidityBonus + (pseudoRandom() - 0.5) * 10)));

      // Wind Speed
      const windBonus = isMonsoon ? 5 * pseudoRandom() : 0;
      const windSpeed = Math.round((cfg.baseWind + windBonus + (pseudoRandom() - 0.5) * 4) * 10) / 10;

      // AQI
      // Winter smog inversion peaks in Nov-Jan (days 300 to 365, and 1 to 45)
      let winterInversionFactor = 0;
      if (dayOfYear > 300 || dayOfYear < 45) {
        winterInversionFactor = 1;
      } else if (dayOfYear >= 45 && dayOfYear < 90) {
        winterInversionFactor = Math.max(0, 1 - (dayOfYear - 45) / 45);
      } else if (dayOfYear >= 270 && dayOfYear <= 300) {
        winterInversionFactor = (dayOfYear - 270) / 30;
      }

      // Rain washes out pollutants (wet scavenging)
      const washOutFactor = Math.max(0.3, 1 - (rainfall / 30));
      const aqiRaw = (cfg.baseAqi + cfg.aqiWinterSpike * winterInversionFactor + (pseudoRandom() - 0.5) * 25) * washOutFactor;
      const aqi = Math.max(18, Math.min(480, Math.round(aqiRaw)));
      const aqiCategory = getAQICategory(aqi);

      // Cloud cover & pressure
      const cloudCover = isMonsoon ? Math.min(100, Math.round(60 + pseudoRandom() * 38)) : Math.round(15 + pseudoRandom() * 35);
      const pressure = Math.round(1012 - (tempAvg - 25) * 0.4 + (pseudoRandom() - 0.5) * 4);
      const uvIndex = isMonsoon ? Math.round(3 + pseudoRandom() * 3) : Math.min(11, Math.round(6 + (tempMax / 40) * 5));

      // Condition text
      let condition = 'Partly Cloudy';
      if (rainfall > 35) condition = 'Heavy Monsoon Downpour';
      else if (rainfall > 10) condition = 'Moderate Monsoon Rain';
      else if (rainfall > 0.5) condition = 'Light Passing Showers';
      else if (aqi > 250) condition = 'Dense Smog & Stagnant Air';
      else if (aqi > 150) condition = 'Atmospheric Haze';
      else if (cloudCover > 70) condition = 'Overcast & Cool Clouds';
      else if (tempMax > 38) condition = 'Intense Direct Heat';
      else if (tempAvg < 16) condition = 'Chilly Clear Skies';
      else condition = 'Pleasant & Clear Sky';

      records.push({
        id: `${cityId}-${dateStr}`,
        date: dateStr,
        cityId,
        cityName: city.name,
        state: city.state,
        tempMax,
        tempMin,
        tempAvg,
        humidity,
        rainfall,
        windSpeed,
        aqi,
        aqiCategory,
        pressure,
        cloudCover,
        uvIndex,
        condition,
      });
    });
  }

  return records;
}

export const HISTORICAL_CLIMATE_RECORDS: ClimateRecord[] = generateHistoricalRecords();
