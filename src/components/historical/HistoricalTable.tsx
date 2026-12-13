import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { CityId, ClimateRecord } from '../../types/climate';
import { CITIES_LIST } from '../../data/historicalClimateData';
import { climateDataService } from '../../services/climateDataService';
import { exportRecordsToCSV } from '../../utils/exportUtils';
import { formatTemp, formatRainfall, formatHumidity, formatWind, getAQIColor } from '../../utils/formatters';

export const HistoricalTable: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityId | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [pageSize] = useState<number>(15);
  const [sortBy, setSortBy] = useState<keyof ClimateRecord>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const queryResult = useMemo(() => {
    return climateDataService.queryHistoricalRecords({
      cityId: selectedCity,
      year: selectedYear,
      month: selectedMonth,
      searchQuery,
      page,
      pageSize,
      sortBy,
      sortDirection,
    });
  }, [selectedCity, selectedYear, selectedMonth, searchQuery, page, pageSize, sortBy, sortDirection]);

  const handleSort = (column: keyof ClimateRecord) => {
    if (sortBy === column) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortDirection('desc');
    }
  };

  const handleExportCSV = () => {
    const allMatching = climateDataService.queryHistoricalRecords({
      cityId: selectedCity,
      year: selectedYear,
      month: selectedMonth,
      searchQuery,
      page: 1,
      pageSize: 10000,
      sortBy,
      sortDirection,
    }).records;

    const filename = `climate_ai_${selectedCity}_${selectedYear || 'all'}_records.csv`;
    exportRecordsToCSV(allMatching, filename);
  };

  return (
    <div className="flex flex-col gap-4 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
              Observational Records Archive
            </span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-slate-300 text-[10px] font-mono">
              {queryResult.totalCount.toLocaleString()} Matching Records
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-0.5">
            Historical Meteorological Explorer
          </h2>
          <p className="text-xs text-slate-400">
            Query, filter, inspect, and export comprehensive daily multi-year meteorological datasets.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 font-bold text-xs shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all self-start md:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Filtered CSV</span>
        </button>
      </div>

      <div className="glass-panel p-4 rounded-2xl md:rounded-3xl border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search date, city, condition..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
          />
        </div>

        <div>
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value as any);
              setPage(1);
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-400/50"
          >
            <option value="all">All 5 Cities</option>
            {CITIES_LIST.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}, {c.state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setPage(1);
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-400/50"
          >
            <option value="all">All Years (2023–2026)</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </div>

        <div>
          <select
            value={selectedMonth}
            onChange={(e) => {
              setSelectedMonth(e.target.value);
              setPage(1);
            }}
            className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-400/50"
          >
            <option value="all">All Months</option>
            <option value="1">January</option>
            <option value="2">February</option>
            <option value="3">March</option>
            <option value="4">April</option>
            <option value="5">May</option>
            <option value="6">June</option>
            <option value="7">July</option>
            <option value="8">August</option>
            <option value="9">September</option>
            <option value="10">October</option>
            <option value="11">November</option>
            <option value="12">December</option>
          </select>
        </div>
      </div>

      <div className="glass-panel rounded-2xl md:rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 backdrop-blur-md text-[10px] uppercase font-mono text-slate-400 border-b border-white/10 select-none">
              <tr>
                <th
                  onClick={() => handleSort('date')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>Date</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('cityName')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>City</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('tempAvg')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>Temp (Avg)</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('rainfall')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>Rainfall</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('humidity')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>Humidity</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('windSpeed')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>Wind</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('aqi')}
                  className="py-3 px-4 cursor-pointer hover:text-cyan-300"
                >
                  <div className="flex items-center gap-1">
                    <span>AQI</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                <th className="py-3 px-4">Weather Condition</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5 font-mono text-slate-200">
              {queryResult.records.map((r) => {
                const aqiSt = getAQIColor(r.aqiCategory);
                return (
                  <tr key={r.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-4 font-mono text-slate-300">{r.date}</td>
                    <td className="py-2.5 px-4 font-sans font-medium text-white">
                      <div>{r.cityName}</div>
                      <div className="text-[10px] text-slate-500 font-normal">{r.state}</div>
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="font-bold text-white text-sm">{formatTemp(r.tempAvg)}</span>
                      <span className="text-[10px] text-slate-400 block font-normal">
                        {r.tempMin}° / {r.tempMax}°
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <span className={r.rainfall > 0 ? 'text-sky-400 font-bold' : 'text-slate-500'}>
                        {formatRainfall(r.rainfall)}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-teal-300">
                      {formatHumidity(r.humidity)}
                    </td>
                    <td className="py-2.5 px-4 text-slate-300">
                      {formatWind(r.windSpeed)}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-white">{r.aqi}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${aqiSt.bg} ${aqiSt.text}`}>
                          {r.aqiCategory.split(' ')[0]}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-sans text-xs text-slate-300">
                      {r.condition}
                    </td>
                  </tr>
                );
              })}

              {queryResult.records.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No matching historical records found for the selected query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-white/10 bg-slate-900/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-slate-400 font-mono text-[11px]">
            Showing page {queryResult.currentPage} of {queryResult.totalPages || 1} ({queryResult.totalCount.toLocaleString()} total items)
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 disabled:pointer-events-none text-slate-200 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 rounded-xl font-mono text-xs font-bold">
              {page}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(queryResult.totalPages, p + 1))}
              disabled={page >= queryResult.totalPages}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 disabled:pointer-events-none text-slate-200 flex items-center gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
