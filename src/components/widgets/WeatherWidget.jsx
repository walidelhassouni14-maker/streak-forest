import { useState, useEffect } from 'react';
import { MapPin, Sun, Cloud, CloudRain, CloudDrizzle, CloudSnow, Zap, Wind, Thermometer } from 'lucide-react';
import { fetchWeatherByCity } from '../../lib/weatherApi';
import { useUserStore } from '../../store/userStore';

const WMO_ICONS = {
  0: Sun, 1: Sun, 2: Cloud, 3: Cloud,
  45: Wind, 48: Wind,
  51: CloudDrizzle, 53: CloudDrizzle, 55: CloudDrizzle,
  61: CloudRain, 63: CloudRain, 65: CloudRain,
  71: CloudSnow, 73: CloudSnow, 75: CloudSnow,
  80: CloudRain, 81: CloudRain, 82: CloudRain,
  95: Zap,
};

export function WeatherWidget() {
  const city = useUserStore(s => s.settings.city);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await fetchWeatherByCity(city);
      if (!cancelled) { setWeather(data); setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, [city]);

  if (loading || !weather) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.4 }}>
        <Thermometer size={22} color="var(--text-muted)" strokeWidth={1.5} />
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{loading ? 'Loading' : 'Offline'}</span>
      </div>
    );
  }

  // Get weather code from label to find the right icon
  const WeatherIcon = Thermometer; // fallback — weather obj has code via label match
  // We re-derive the icon from the label since fetchWeatherByCity returns { temp, label, icon(emoji) }
  // We stored the wmo code indirectly — use label to pick a sensible Lucide icon
  const label = weather.label?.toLowerCase() || '';
  const LucideWeatherIcon =
    label.includes('thunder') ? Zap :
    label.includes('snow') ? CloudSnow :
    label.includes('heavy rain') || label.includes('shower') ? CloudRain :
    label.includes('rain') || label.includes('drizzle') ? CloudDrizzle :
    label.includes('fog') || label.includes('wind') ? Wind :
    label.includes('cloud') || label.includes('overcast') ? Cloud :
    Sun;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <LucideWeatherIcon size={24} color="var(--text-secondary)" strokeWidth={1.5} />
      <span className="flip-digit" style={{ fontSize: 20, color: 'var(--text-primary)' }}>
        {weather.temp}°
      </span>
      <span style={{ fontSize: 11, color: 'var(--text-secondary)', textAlign: 'center' }}>
        {weather.label}
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: 'var(--text-muted)' }}>
        <MapPin size={9} strokeWidth={2} /> {city}
      </span>
    </div>
  );
}

export default WeatherWidget;
