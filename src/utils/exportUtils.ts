import type { ClimateRecord } from '../types/climate';

export function exportRecordsToCSV(records: ClimateRecord[], filename: string = 'climate_ai_historical_records.csv') {
  if (records.length === 0) return;

  const headers = [
    'Record_ID',
    'Date',
    'City',
    'State',
    'Temperature_Max_C',
    'Temperature_Min_C',
    'Temperature_Avg_C',
    'Humidity_Pct',
    'Rainfall_mm',
    'Wind_Speed_kmh',
    'AQI',
    'AQI_Category',
    'Pressure_hPa',
    'Cloud_Cover_Pct',
    'UV_Index',
    'Condition',
  ];

  const rows = records.map((r) => [
    r.id,
    r.date,
    `"${r.cityName}"`,
    `"${r.state}"`,
    r.tempMax,
    r.tempMin,
    r.tempAvg,
    r.humidity,
    r.rainfall,
    r.windSpeed,
    r.aqi,
    `"${r.aqiCategory}"`,
    r.pressure,
    r.cloudCover,
    r.uvIndex,
    `"${r.condition}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
