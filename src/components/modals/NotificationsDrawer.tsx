import React from 'react';
import { X, Bell, CloudRain, Activity, CheckCircle2 } from 'lucide-react';
import { useClimate } from '../../context/ClimateContext';

export const NotificationsDrawer: React.FC = () => {
  const { isNotificationsOpen, setIsNotificationsOpen, setActiveCityId, setActivePage } = useClimate();

  if (!isNotificationsOpen) return null;

  const alerts = [
    {
      id: '1',
      city: 'Mumbai',
      cityId: 'mumbai' as const,
      type: 'warning',
      icon: CloudRain,
      title: 'Southwest Monsoon Influx Alert',
      message: 'Intense convective precipitation detected with 24h accumulation reaching 124 mm. Marine boundary layer remains active.',
      time: '22m ago',
      color: 'text-sky-400',
      border: 'border-sky-500/30',
      bg: 'bg-sky-500/10',
    },
    {
      id: '2',
      city: 'Delhi',
      cityId: 'delhi' as const,
      type: 'alert',
      icon: Activity,
      title: 'Boundary Layer Particulate Advisory',
      message: 'Thermal inversion and low wind speeds (9 km/h) have elevated AQI into the Unhealthy range (92-210 expected).',
      time: '1h ago',
      color: 'text-amber-400',
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/10',
    },
    {
      id: '3',
      city: 'Bengaluru',
      cityId: 'bengaluru' as const,
      type: 'positive',
      icon: CheckCircle2,
      title: 'Highland Thermal Stability',
      message: 'Deccan plateau air currents maintain optimal thermal comfort (24.2°C mean) and excellent ventilation index.',
      time: '3h ago',
      color: 'text-emerald-400',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/10',
    },
  ];

  return (
    <div className="fixed inset-0 z-[1000] flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md h-full glass-panel p-6 border-l border-white/10 shadow-2xl flex flex-col justify-between gap-4 animate-in slide-in-from-right duration-300">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Meteorological Alerts</h3>
                <span className="text-[10px] text-slate-400 font-mono">Real-time Station Feeds</span>
              </div>
            </div>

            <button
              onClick={() => setIsNotificationsOpen(false)}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            {alerts.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl border ${item.border} ${item.bg} flex flex-col gap-2 transition-all hover:scale-[1.01]`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                      <span className="text-xs font-bold text-white">{item.title}</span>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">{item.time}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.message}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px]">
                    <span className="font-mono text-slate-400">Region: {item.city}</span>
                    <button
                      onClick={() => {
                        setActiveCityId(item.cityId);
                        setIsNotificationsOpen(false);
                        setActivePage('dashboard');
                      }}
                      className={`font-semibold ${item.color} hover:underline`}
                    >
                      View in Dashboard →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setIsNotificationsOpen(false)}
          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold transition-colors"
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
};
