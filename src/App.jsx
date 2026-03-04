import React, { useState, useEffect } from 'react';
import { Search, MapPin, Cloud, Wind, Droplets, Sun, Navigation, Calendar, Anchor, Thermometer, Eye, Gauge, ArrowDown, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { weatherService } from './services/weatherService';

function App() {
  const [query, setQuery] = useState('New York');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('current');

  const fetchWeather = async (searchQuery) => {
    setLoading(true);
    setError(null);
    try {
      let data;
      switch (activeTab) {
        case 'forecast':
          data = await weatherService.getForecast(searchQuery, 7);
          break;
        case 'historical':
          data = await weatherService.getHistorical(searchQuery, new Date(Date.now() - 86400000).toISOString().split('T')[0]);
          break;
        case 'marine':
          data = await weatherService.getMarine(searchQuery);
          break;
        default:
          data = await weatherService.getCurrent(searchQuery);
      }

      if (data.error) {
        setError(data.error.info || 'An error occurred while fetching weather data.');
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setError('Failed to connect to weather service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(query);
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(query);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      {/* Background Decorative Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Header / Search */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-12 gap-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 glass-panel rounded-2xl">
            <Cloud className="w-8 h-8 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white uppercase">Atmospher<span className="text-cyan-400">ix</span></h1>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Next-Gen Weather Intelligence</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="relative w-full md:w-[450px] group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Global Search (City, Zip, Lat/Long)..."
            className="w-full glass-panel bg-white/5 py-4 pl-12 pr-6 rounded-2xl outline-none border border-white/10 focus:border-cyan-400/50 focus:bg-white/10 transition-all text-white placeholder-slate-500 font-medium"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-cyan-400/20 text-cyan-400 opacity-0 group-focus-within:opacity-100 transition-opacity">
            <ArrowUp className="w-4 h-4 rotate-90" />
          </button>
        </form>

        <div className="hidden lg:flex items-center gap-4">
          <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2 border-white/5 bg-white/[0.02]">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Engine</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 relative z-10">
        {/* Navigation Sidebar */}
        <nav className="glass-panel p-3 rounded-[32px] h-fit flex flex-col gap-2 border-white/5 bg-white/[0.02]">
          {[
            { id: 'current', label: 'Overview', icon: Navigation },
            { id: 'forecast', label: '7-Day Forecast', icon: Cloud },
            { id: 'historical', label: 'Historical Data', icon: Calendar },
            { id: 'marine', label: 'Marine / Oceanic', icon: Anchor },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${activeTab === item.id
                ? 'bg-gradient-to-r from-violet-600/20 to-cyan-600/20 border border-white/10 text-white shadow-lg'
                : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                }`}
            >
              <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.id ? 'text-cyan-400' : ''}`} />
              <span className="font-bold text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Dynamic Display Area */}
        <div className="flex flex-col gap-8">
          {loading ? (
            <div className="glass-panel rounded-[40px] p-32 flex flex-col items-center justify-center border-white/5">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-cyan-400/10 border-t-cyan-400 rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-violet-400/5 rounded-full animate-pulse"></div>
              </div>
              <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mt-8">Synchronizing Data</p>
            </div>
          ) : error ? (
            <div className="glass-panel rounded-[40px] p-16 text-center border-red-500/20 bg-red-500/[0.02]">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Cloud className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Atmospheric Disruption</h2>
              <p className="text-slate-400 mb-8 max-w-sm mx-auto">{error}</p>
              <button
                onClick={() => fetchWeather(query)}
                className="px-8 py-3 bg-white/5 hover:bg-white/10 glass-panel rounded-2xl text-white font-bold text-sm transition-all border-white/10"
              >
                RECATEGORIZE SEARCH
              </button>
            </div>
          ) : weatherData && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5, ease: 'circOut' }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {/* Hero View */}
                <div className="md:col-span-2 lg:col-span-3 glass-panel p-10 rounded-[48px] border-white/10 bg-white/[0.03] overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] -translate-y-1/2 translate-x-1/2 group-hover:bg-cyan-500/15 transition-colors"></div>

                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 text-cyan-400/80 mb-6 bg-cyan-400/5 w-fit px-4 py-1.5 rounded-full border border-cyan-400/10">
                        <MapPin className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{weatherData.location?.name}, {weatherData.location?.country}</span>
                      </div>

                      <div className="flex items-start gap-4 mb-2">
                        <h2 className="text-[140px] leading-none font-black text-white tracking-tighter">
                          {activeTab === 'historical' ? weatherData.historical?.[Object.keys(weatherData.historical)[0]]?.avgtemp : weatherData.current?.temperature}
                          <span className="text-5xl text-slate-600 align-top mt-8 inline-block">°</span>
                        </h2>
                        <div className="flex flex-col pt-12">
                          <span className="text-4xl font-black text-cyan-400 leading-none">Celsius</span>
                          <span className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">
                            {activeTab === 'historical' ? 'Historical Average' : weatherData.current?.weather_descriptions?.[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-6 min-w-[200px]">
                      <div className="relative">
                        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                          src={weatherData.current?.weather_icons?.[0] || 'https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png'}
                          alt="Status"
                          className="w-48 h-48 drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] relative z-10"
                        />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-white tracking-tight">
                          {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
                        </p>
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">
                          Sync: {weatherData.location?.localtime}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-Metrics Section */}
                {activeTab === 'current' && (
                  <>
                    <MetricCard
                      icon={Wind}
                      label="Wind Analytics"
                      value={`${weatherData.current?.wind_speed} km/h`}
                      subtext={`Heading: ${weatherData.current?.wind_dir}`}
                      color="text-blue-400"
                    />
                    <MetricCard
                      icon={Droplets}
                      label="Atmospheric Moisture"
                      value={`${weatherData.current?.humidity}%`}
                      subtext={`Static: ${weatherData.current?.pressure} hPa`}
                      color="text-cyan-400"
                    />
                    <MetricCard
                      icon={Thermometer}
                      label="Thermal Indices"
                      value={`${weatherData.current?.feelslike}°`}
                      subtext={`UV Exposure: ${weatherData.current?.uv_index}`}
                      color="text-violet-400"
                    />
                    <MetricCard
                      icon={Eye}
                      label="Visual Range"
                      value={`${weatherData.current?.visibility} km`}
                      subtext="Atmospheric Clarity"
                      color="text-slate-300"
                    />
                    <MetricCard
                      icon={Gauge}
                      label="Precipitation"
                      value={`${weatherData.current?.precip} mm`}
                      subtext="Accumulation Rate"
                      color="text-blue-500"
                    />
                    <div className="glass-panel p-8 rounded-[40px] border-white/10 bg-gradient-to-br from-violet-600/10 to-cyan-500/10 flex flex-col justify-center items-center text-center">
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 mb-2">SaaS Insights</p>
                      <h4 className="text-lg font-bold text-white mb-2">Ideal Conditions for Operations</h4>
                      <p className="text-slate-400 text-xs">Based on current atmospheric stability metrics.</p>
                    </div>
                  </>
                )}

                {/* Forecast Display */}
                {activeTab === 'forecast' && weatherData.forecast && (
                  <div className="md:col-span-2 lg:col-span-3 mt-4">
                    <div className="flex justify-between items-center mb-8 px-4">
                      <h3 className="text-2xl font-black text-white">Projected Atmosphere</h3>
                      <div className="px-4 py-1.5 glass-panel rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest border-white/5">7-Day Analysis</div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                      {Object.keys(weatherData.forecast).map((dateKey, i) => {
                        const day = weatherData.forecast[dateKey];
                        return (
                          <div key={dateKey} className="glass-panel p-6 rounded-[32px] flex flex-col items-center gap-4 border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer group">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{new Date(dateKey).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                              <Cloud className={`w-6 h-6 ${i === 0 ? 'text-cyan-400' : 'text-slate-500'} group-hover:text-white transition-colors`} />
                            </div>
                            <div className="flex flex-col items-center leading-none">
                              <span className="text-2xl font-black text-white">{day.avgtemp}°</span>
                              <span className="text-[10px] font-black text-cyan-400/50 mt-1 uppercase">Outlook</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Historical Section */}
                {activeTab === 'historical' && weatherData.historical && (
                  <div className="md:col-span-2 lg:col-span-3 mt-4">
                    <div className="flex justify-between items-center mb-8 px-4">
                      <h3 className="text-2xl font-black text-white">Past 24 Hours Overview</h3>
                      <div className="px-4 py-1.5 glass-panel rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest border-white/5">Daily Summary</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Object.keys(weatherData.historical).map((dateKey) => {
                        const dayData = weatherData.historical[dateKey];
                        return (
                          <div key={dateKey} className="glass-panel p-8 rounded-[40px] border-white/10 bg-white/[0.02] flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                              <Calendar className="w-6 h-6 text-violet-400" />
                              <span className="text-sm font-bold text-white uppercase tracking-widest">{new Date(dateKey).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            <div className="flex items-end gap-2">
                              <p className="text-5xl font-black text-white">{dayData.avgtemp}°</p>
                              <span className="text-xl font-bold text-cyan-400">C</span>
                            </div>
                            <p className="text-slate-400 text-sm">{dayData.weather_descriptions?.[0]}</p>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="flex items-center gap-2 text-slate-400">
                                <ArrowUp className="w-4 h-4 text-red-400" />
                                <span className="text-xs font-medium">Max: {dayData.maxtemp}°</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-400">
                                <ArrowDown className="w-4 h-4 text-blue-400" />
                                <span className="text-xs font-medium">Min: {dayData.mintemp}°</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-400">
                                <Wind className="w-4 h-4 text-blue-400" />
                                <span className="text-xs font-medium">Wind: {dayData.avgwind} km/h</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-400">
                                <Droplets className="w-4 h-4 text-cyan-400" />
                                <span className="text-xs font-medium">Humidity: {dayData.avghumidity}%</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Marine Section */}
                {activeTab === 'marine' && weatherData.marine && (
                  <>
                    <MetricCard
                      icon={Anchor}
                      label="Wave Frequency"
                      value={`${weatherData.marine.current?.wave_height}m`}
                      subtext={`Direction: ${weatherData.marine.current?.wave_direction}`}
                      color="text-cyan-200"
                    />
                    <MetricCard
                      icon={Gauge}
                      label="Sea Level Pressure"
                      value={`${weatherData.marine.current?.pressure} hPa`}
                      subtext="Oceanic Stability"
                      color="text-blue-400"
                    />
                    <MetricCard
                      icon={Thermometer}
                      label="Water Temperature"
                      value={`${weatherData.marine.current?.water_temp}°C`}
                      subtext="Surface Conditions"
                      color="text-indigo-400"
                    />
                    <div className="md:col-span-1 lg:col-span-1 glass-panel p-8 rounded-[40px] bg-cyan-900/10 border-cyan-400/20 flex flex-col justify-center items-center text-center">
                      <Anchor className="w-12 h-12 text-cyan-400 mb-4 opacity-30" />
                      <h4 className="text-sm font-black text-white uppercase tracking-widest">Marine Ops Ready</h4>
                      <p className="text-slate-500 text-[10px] mt-2 font-bold uppercase tracking-tight">Surface Conditions: Optimal</p>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      <footer className="mt-20 py-12 w-full max-w-6xl border-t border-white/5 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">
            &copy; 2026 Atmospherix Logic Systems &middot; Precision Data Architecture
          </div>
          <div className="flex gap-8">
            {['API Status', 'Documentation', 'SLA', 'Security'].map(link => (
              <span key={link} className="text-slate-600 text-[10px] font-black uppercase tracking-widest hover:text-slate-400 cursor-pointer transition-colors">{link}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, subtext, color }) {
  return (
    <div className="glass-panel p-8 rounded-[40px] flex flex-col gap-6 border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all group">
      <div className={`p-4 rounded-[20px] bg-white/5 w-fit group-hover:scale-110 transition-transform`}>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
      <div>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
        <p className="text-xs text-slate-500 mt-1 font-medium italic">{subtext}</p>
      </div>
    </div>
  );
}

export default App;
