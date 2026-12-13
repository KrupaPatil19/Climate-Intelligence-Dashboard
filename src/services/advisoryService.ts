import type { ClimateAdvisory } from '../types/climate';

export interface AdvisoryInputParams {
  tempAvg: number;
  tempMax?: number;
  tempMin?: number;
  rainfall: number;
  humidity: number;
  aqi?: number;
  windSpeed?: number;
  rainProbability?: number;
  condition?: string;
}

export interface ClimateSuggestion {
  emoji: string;
  text: string;
  priority: number; // lower = higher priority for ordering
}

/**
 * THRESHOLDS — keep them here for easy tuning
 */
const T = {
  rain_mm_moderate: 1.5,
  rain_mm_heavy: 25,
  rain_prob_moderate: 40,
  rain_prob_high: 80,
  temp_hot: 30,          // avg °C
  temp_very_hot: 34,     // avg °C
  temp_peak_hot: 32,     // max °C
  temp_cold: 18,         // avg °C
  temp_very_cold: 12,    // avg °C
  humidity_high: 70,
  humidity_sultry: 85,
  aqi_moderate: 100,
  aqi_poor: 150,
  aqi_severe: 250,
  wind_high: 35,         // km/h
  wind_very_high: 55,    // km/h
};

/**
 * getClimateSuggestions
 * Generates concise, user-friendly climate-aware lifestyle suggestions
 * from existing climate data values. Returns 1–3 unique suggestions.
 */
export function getClimateSuggestions(params: AdvisoryInputParams): ClimateSuggestion[] {
  const {
    tempAvg,
    tempMax = tempAvg + 3,
    tempMin = tempAvg - 3,
    rainfall,
    humidity,
    aqi = 60,
    windSpeed = 15,
    rainProbability = rainfall > T.rain_mm_moderate ? 80 : 15,
    condition = '',
  } = params;

  const suggestions: ClimateSuggestion[] = [];
  const condLower = condition.toLowerCase();
  const isThunderstorm = condLower.includes('thunder') || condLower.includes('storm');
  const isClearSunny = condLower.includes('clear') || condLower.includes('sunny') || condLower.includes('fair');

  // --- THUNDERSTORM (highest priority) ---
  if (isThunderstorm) {
    suggestions.push({
      emoji: '⛈️',
      text: 'Thunderstorm risk — avoid exposed outdoor areas and seek shelter if lightning develops.',
      priority: 0,
    });
  }

  // --- RAIN / UMBRELLA ---
  if (rainfall >= T.rain_mm_heavy || rainProbability >= T.rain_prob_high) {
    suggestions.push({
      emoji: '☔',
      text: 'Heavy rain expected — carry an umbrella and consider waterproof footwear.',
      priority: 1,
    });
  } else if (rainfall >= T.rain_mm_moderate || rainProbability >= T.rain_prob_moderate) {
    suggestions.push({
      emoji: '🌂',
      text: 'Rain likely — keep an umbrella with you before heading outside.',
      priority: 1,
    });
  }

  // --- VERY HIGH TEMPERATURE ---
  if (tempAvg >= T.temp_very_hot || tempMax >= 38) {
    suggestions.push({
      emoji: '🌡️',
      text: 'Very high temperature — avoid prolonged outdoor exposure during peak afternoon hours and stay well hydrated.',
      priority: 2,
    });
  } else if (tempMax >= T.temp_peak_hot || tempAvg >= T.temp_hot) {
    // Sunny + hot combo
    if (isClearSunny || humidity < 60) {
      suggestions.push({
        emoji: '☀️',
        text: 'Warm and sunny — wear a hat, apply sunscreen, and carry water.',
        priority: 2,
      });
    } else {
      suggestions.push({
        emoji: '🌡️',
        text: 'Elevated temperature — stay hydrated and limit strenuous outdoor activity.',
        priority: 2,
      });
    }
  }

  // --- LOW TEMPERATURE / COLD ---
  if (tempMin <= T.temp_very_cold || tempAvg <= T.temp_very_cold) {
    suggestions.push({
      emoji: '🧥',
      text: 'Cold conditions — wear a warm coat and thermal layers, especially in the morning.',
      priority: 3,
    });
  } else if (tempAvg <= T.temp_cold || tempMin <= 16) {
    suggestions.push({
      emoji: '🧥',
      text: 'Cool conditions — consider carrying a light jacket for morning and evening.',
      priority: 3,
    });
  }

  // --- HIGH HUMIDITY (only add if not already covered by heat msg above) ---
  if (humidity >= T.humidity_sultry) {
    const alreadyHasHeat = suggestions.some((s) => s.priority === 2);
    suggestions.push({
      emoji: '💧',
      text: alreadyHasHeat
        ? 'High humidity — wear lightweight, breathable clothing to stay comfortable.'
        : 'High humidity — stay hydrated and wear lightweight, breathable clothing.',
      priority: 4,
    });
  } else if (humidity >= T.humidity_high && !suggestions.some((s) => s.priority === 2)) {
    suggestions.push({
      emoji: '💧',
      text: 'Moderate humidity — stay hydrated and wear breathable fabrics.',
      priority: 4,
    });
  }

  // --- STRONG WIND ---
  if (windSpeed >= T.wind_very_high) {
    suggestions.push({
      emoji: '💨',
      text: 'Very strong winds — take care when travelling and secure loose outdoor items.',
      priority: 5,
    });
  } else if (windSpeed >= T.wind_high) {
    suggestions.push({
      emoji: '🌬️',
      text: 'Strong winds — take care when travelling outdoors.',
      priority: 5,
    });
  }

  // --- POOR AIR QUALITY ---
  if (aqi >= T.aqi_severe) {
    suggestions.push({
      emoji: '😷',
      text: 'Severe air quality — wear an N95 mask outdoors and keep windows sealed indoors.',
      priority: 6,
    });
  } else if (aqi >= T.aqi_poor) {
    suggestions.push({
      emoji: '😷',
      text: 'Poor air quality — consider limiting prolonged outdoor activity and wearing a mask.',
      priority: 6,
    });
  } else if (aqi >= T.aqi_moderate) {
    suggestions.push({
      emoji: '🌫️',
      text: 'Moderate air quality — sensitive groups may wish to limit extended outdoor exposure.',
      priority: 6,
    });
  }

  // --- COMFORTABLE CONDITIONS (fallback if nothing else triggered) ---
  if (suggestions.length === 0) {
    suggestions.push({
      emoji: '✅',
      text: 'Weather conditions look comfortable for outdoor activities. Enjoy the day!',
      priority: 9,
    });
  }

  // Sort by priority and cap at 3
  return suggestions.sort((a, b) => a.priority - b.priority).slice(0, 3);
}

/* ─── Keep existing AdvisoryService for advisory cards ─── */
export class AdvisoryService {
  public generateAdvisories(params: AdvisoryInputParams): ClimateAdvisory[] {
    const advisories: ClimateAdvisory[] = [];
    const { tempAvg, tempMax = tempAvg + 3, tempMin = tempAvg - 3, rainfall, humidity, aqi = 60, rainProbability = rainfall > 0 ? 80 : 15 } = params;

    if (rainfall >= 1.5 || rainProbability >= 40) {
      const isHeavy = rainfall >= 25 || rainProbability >= 80;
      advisories.push({
        id: 'advisory-rain-umbrella',
        type: 'umbrella',
        title: isHeavy ? 'Heavy Precipitation Alert' : 'Rain Influx Expected',
        recommendation: isHeavy
          ? 'Carry a sturdy umbrella and rainproof outerwear. Expect urban runoff and reduced road traction.'
          : 'Carry a compact umbrella or light raincoat — passing precipitation likely.',
        triggerCondition: `Rainfall ${rainfall}mm (Prob: ${rainProbability}%)`,
        severity: isHeavy ? 'high' : 'moderate',
        icon: 'Umbrella',
        badgeLabel: 'Carry Umbrella',
      });
    }

    if (tempMax >= 32 || tempAvg >= 30) {
      const isExtreme = tempMax >= 38;
      advisories.push({
        id: 'advisory-high-temp-hydration',
        type: 'heat',
        title: isExtreme ? 'Intense Heat Warning' : 'Elevated Thermal Load',
        recommendation: isExtreme
          ? 'Maintain strict hydration (3-4L water/electrolytes). Wear a wide-brim UV hat and avoid midday sun exposure.'
          : 'Stay well-hydrated throughout the day and wear a sun hat or UV sunglasses when outdoors.',
        triggerCondition: `Peak Temp ${tempMax}°C (Avg ${tempAvg}°C)`,
        severity: isExtreme ? 'critical' : 'high',
        icon: 'Sun',
        badgeLabel: 'Hydration & Hat',
      });
    }

    if (humidity >= 70) {
      const isSultry = humidity >= 85;
      advisories.push({
        id: 'advisory-high-humidity-breathable',
        type: 'humidity',
        title: isSultry ? 'Sultry Atmospheric Moisture' : 'High Humidity Index',
        recommendation: isSultry
          ? 'Wear ultra-light, loose breathable linen or cotton garments. Maintain continuous electrolyte intake to assist evaporative cooling.'
          : 'Wear breathable natural fabrics and hydrate regularly to prevent heat-moisture fatigue.',
        triggerCondition: `Humidity ${humidity}%`,
        severity: isSultry ? 'high' : 'moderate',
        icon: 'Droplets',
        badgeLabel: 'Breathable Clothing',
      });
    }

    if (tempMin <= 16 || tempAvg <= 18) {
      const isChilly = tempMin <= 10;
      advisories.push({
        id: 'advisory-low-temp-warm-clothes',
        type: 'cold',
        title: isChilly ? 'Cold Wave Caution' : 'Brisk Highland / Morning Chill',
        recommendation: isChilly
          ? 'Heavy insulated outerwear (woolen coat / thermal inner layers) essential during morning and evening dips.'
          : 'Wear light warm layers (jacket / cardigan) during cooler morning and nighttime intervals.',
        triggerCondition: `Min Temp ${tempMin}°C`,
        severity: isChilly ? 'high' : 'moderate',
        icon: 'Wind',
        badgeLabel: 'Warm Clothing',
      });
    }

    if (aqi >= 150) {
      const isSevere = aqi >= 250;
      advisories.push({
        id: 'advisory-aqi-mask',
        type: 'aqi',
        title: isSevere ? 'Severe Smog Advisory' : 'Particulate Stagnation Alert',
        recommendation: isSevere
          ? 'N95 particulate respirator mask required outdoors. Keep windows sealed and operate indoor HEPA purifiers.'
          : 'Sensitive groups should wear a protective mask and limit strenuous outdoor exercise.',
        triggerCondition: `AQI ${aqi}`,
        severity: isSevere ? 'critical' : 'high',
        icon: 'Activity',
        badgeLabel: 'Wear N95 Mask',
      });
    }

    return advisories;
  }
}

export const advisoryService = new AdvisoryService();
