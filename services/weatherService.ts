export interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    windSpeed: number;
    windDirection: number;
    pressure: number;
    rain: number;
    humidity: number;
    weatherCode: number;
    description: string;
    icon: string;
    time: string;
  };
  daily: Array<{
    date: string;
    tempMax: number;
    tempMin: number;
    weatherCode: number;
    description: string;
    icon: string;
    sunrise: string;
    sunset: string;
  }>;
}

export interface CityResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  region?: string;
}

// Mappe les codes météo WMO vers des descriptions en Français et des icônes Ionicons
export function mapWeatherCode(code: number): { description: string; icon: string } {
  if (code === 0) return { description: "Ciel dégagé", icon: "sunny" };
  if (code === 1) return { description: "Principalement dégagé", icon: "partly-sunny" };
  if (code === 2) return { description: "Partiellement nuageux", icon: "partly-sunny" };
  if (code === 3) return { description: "Couvert", icon: "cloudy" };
  if (code === 45 || code === 48) return { description: "Brouillard", icon: "cloud-outline" };
  if (code === 51 || code === 53 || code === 55) return { description: "Bruine légère", icon: "rainy-outline" };
  if (code === 56 || code === 57) return { description: "Bruine verglaçante", icon: "snow-outline" };
  if (code === 61) return { description: "Pluie faible", icon: "rainy-outline" };
  if (code === 63) return { description: "Pluie modérée", icon: "rainy" };
  if (code === 65) return { description: "Pluie forte", icon: "thunderstorm-outline" };
  if (code === 66 || code === 67) return { description: "Pluie verglaçante", icon: "snow-outline" };
  if (code === 71) return { description: "Chute de neige légère", icon: "snow" };
  if (code === 73) return { description: "Chute de neige modérée", icon: "snow" };
  if (code === 75) return { description: "Chute de neige forte", icon: "snow" };
  if (code === 77) return { description: "Grains de neige", icon: "snow" };
  if (code === 80 || code === 81 || code === 82) return { description: "Averses de pluie", icon: "rainy" };
  if (code === 85 || code === 86) return { description: "Averses de neige", icon: "snow" };
  if (code === 95) return { description: "Orage faible à modéré", icon: "thunderstorm" };
  if (code === 96 || code === 99) return { description: "Orage avec grêle", icon: "thunderstorm" };

  return { description: "Inconnu", icon: "help-circle-outline" };
}

// Calcule la direction cardinale à partir des degrés (0-360)
export function getWindDirectionLabel(deg: number): string {
  const directions = [
    { label: "Nord (N)", min: 337.5, max: 360 },
    { label: "Nord (N)", min: 0, max: 22.5 },
    { label: "Nord-Est (NE)", min: 22.5, max: 67.5 },
    { label: "Est (E)", min: 67.5, max: 112.5 },
    { label: "Sud-Est (SE)", min: 112.5, max: 157.5 },
    { label: "Sud (S)", min: 157.5, max: 202.5 },
    { label: "Sud-Ouest (SO)", min: 202.5, max: 247.5 },
    { label: "Ouest (O)", min: 247.5, max: 292.5 },
    { label: "Nord-Ouest (NO)", min: 292.5, max: 337.5 },
  ];

  const matched = directions.find((d) => deg >= d.min && deg < d.max);
  return matched ? matched.label : `${deg}°`;
}

// Fonction utilitaire pour formater la date
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });
}

// Formate l'heure uniquement (HHhMM)
function formatTimeOnly(dateTimeStr: string): string {
  const date = new Date(dateTimeStr);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}h${minutes}`;
}

// Formate la date de dernière mise à jour
function formatLastUpdated(timeStr: string): string {
  const date = new Date(timeStr);
  const day = date.getDate();
  const month = date.toLocaleDateString("fr-FR", { month: "long" });
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${day} ${month} à ${hours}h${minutes}`;
}

export const WeatherService = {
  /**
   * Récupère la météo actuelle et les prévisions pour des coordonnées données.
   */
  async fetchWeather(lat: number, lon: number): Promise<WeatherData> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,rain&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Impossible de récupérer la météo");
      }

      const data = await response.json();

      const current = data.current;
      const daily = data.daily;

      const currentMapped = mapWeatherCode(current.weather_code);

      const dailyForecasts = daily.time.map((timeStr: string, index: number) => {
        const mappedDaily = mapWeatherCode(daily.weather_code[index]);
        return {
          date: formatDate(timeStr),
          tempMax: Math.round(daily.temperature_2m_max[index]),
          tempMin: Math.round(daily.temperature_2m_min[index]),
          weatherCode: daily.weather_code[index],
          description: mappedDaily.description,
          icon: mappedDaily.icon,
          sunrise: formatTimeOnly(daily.sunrise[index]),
          sunset: formatTimeOnly(daily.sunset[index]),
        };
      });

      return {
        current: {
          temp: Math.round(current.temperature_2m),
          feelsLike: Math.round(current.apparent_temperature),
          windSpeed: Math.round(current.wind_speed_10m),
          windDirection: current.wind_direction_10m,
          pressure: Math.round(current.pressure_msl),
          rain: current.rain || 0,
          humidity: Math.round(current.relative_humidity_2m),
          weatherCode: current.weather_code,
          description: currentMapped.description,
          icon: currentMapped.icon,
          time: formatLastUpdated(current.time),
        },
        daily: dailyForecasts,
      };
    } catch (error) {
      console.error("Erreur dans fetchWeather:", error);
      throw error;
    }
  },

  /**
   * Recherche des villes correspondantes à une requête textuelle.
   */
  async searchCities(query: string): Promise<CityResult[]> {
    if (!query || query.trim().length < 2) return [];

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query
    )}&count=10&language=fr&format=json`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Erreur de géocodage");
      }

      const data = await response.json();
      if (!data.results) return [];

      return data.results.map((item: any) => ({
        id: item.id,
        name: item.name,
        latitude: item.latitude,
        longitude: item.longitude,
        country: item.country || "",
        region: item.admin1 || "",
      }));
    } catch (error) {
      console.error("Erreur dans searchCities:", error);
      return [];
    }
  },
};
