import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { WeatherService, WeatherData } from "@/services/weatherService";
import { useFavorites } from "@/hooks/useFavorites";
import { WeatherDetails } from "@/components/WeatherDetails";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

export default function DetailScreen() {
  const { id, name, latitude, longitude, country, region } =
    useLocalSearchParams();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  const cityId = Number(id);
  const lat = Number(latitude);
  const lon = Number(longitude);
  const cityName = name as string;

  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const isFav = isFavorite(cityId);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await WeatherService.fetchWeather(lat, lon);
        setWeather(data);
      } catch (err) {
        setError("Impossible de charger les données météo pour cette ville.");
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, [lat, lon]);

  const handleToggleFavorite = () => {
    if (cityId === -1) return; // Ne pas stocker la position GPS actuelle comme favori

    const cityData = {
      id: cityId,
      name: cityName,
      latitude: lat,
      longitude: lon,
      country: (country as string) || "",
      region: (region as string) || "",
    };

    if (isFav) {
      removeFavorite(cityId);
    } else {
      addFavorite(cityData);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: cityName === "Ma Position" ? "Météo Locale" : cityName,
          headerRight: () =>
            cityId !== -1 ? (
              <TouchableOpacity
                onPress={handleToggleFavorite}
                style={styles.headerButton}
              >
                <Ionicons
                  name={isFav ? "heart" : "heart-outline"}
                  size={24}
                  color={isFav ? "#ff4a4a" : colors.text}
                />
              </TouchableOpacity>
            ) : null,
          headerTintColor: colors.text,
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerShadowVisible: false,
        }}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.tint} />
          <Text style={[styles.infoText, { color: colors.text }]}>
            Chargement de la météo...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons name="alert-circle-outline" size={48} color="#ff4a4a" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : weather ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroSection}>
            <Text style={[styles.cityName, { color: colors.text }]}>
              {cityName === "Ma Position" ? "Météo Locale" : cityName}
            </Text>
            {region || country ? (
              <Text
                style={[
                  styles.locationSubtitle,
                  { color: isDark ? "#9BA1A6" : "#687076" },
                ]}
              >
                {region ? `${region}, ` : ""}{country}
              </Text>
            ) : null}

            <View style={styles.mainTempContainer}>
              <Text style={[styles.tempText, { color: colors.text }]}>
                {weather.current.temp}°
              </Text>
              <Ionicons
                name={weather.current.icon as any}
                size={82}
                color={isDark ? "#ffd60a" : "#f5b041"}
              />
            </View>

            <Text style={[styles.descText, { color: colors.text }]}>
              {weather.current.description}
            </Text>

            {weather.daily[0] && (
              <Text
                style={[
                  styles.minMaxText,
                  { color: isDark ? "#9BA1A6" : "#687076" },
                ]}
              >
                Min : {weather.daily[0].tempMin}°  •  Max : {weather.daily[0].tempMax}°
              </Text>
            )}
          </View>

          <WeatherDetails weather={weather} />

          <Text
            style={[
              styles.lastUpdatedText,
              { color: isDark ? "#4e5256" : "#8e8e93" },
            ]}
          >
            Dernière mise à jour : {weather.current.time}
          </Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  headerButton: {
    padding: 6,
  },
  infoText: {
    fontSize: 14,
    marginTop: 12,
  },
  errorText: {
    color: "#ff4a4a",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
  heroSection: {
    alignItems: "center",
    marginVertical: 20,
  },
  cityName: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -1,
  },
  locationSubtitle: {
    fontSize: 14,
    marginTop: 4,
    textAlign: "center",
  },
  mainTempContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginVertical: 16,
  },
  tempText: {
    fontSize: 78,
    fontWeight: "200",
    letterSpacing: -3,
  },
  descText: {
    fontSize: 18,
    fontWeight: "600",
    textTransform: "capitalize",
    textAlign: "center",
  },
  minMaxText: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    letterSpacing: 0.2,
  },
  lastUpdatedText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
    fontStyle: "italic",
    fontWeight: "500",
  },
});
