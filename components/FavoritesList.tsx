import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WeatherService, WeatherData } from "@/services/weatherService";
import { FavoriteCity } from "@/hooks/useFavorites";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface FavoritesListProps {
  favorites: FavoriteCity[];
  onPressCity: (city: FavoriteCity) => void;
}

export function FavoritesList({ favorites, onPressCity }: FavoritesListProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="heart-outline"
          size={48}
          color={colorScheme === "dark" ? "#4e5256" : "#c4c8cc"}
        />
        <Text
          style={[
            styles.emptyText,
            { color: colorScheme === "dark" ? "#9BA1A6" : "#687076" },
          ]}
        >
          Aucune ville favorite. Recherchez une ville et ajoutez-la à vos favoris depuis ses détails !
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.sectionTitle,
          { color: colorScheme === "dark" ? "#8da5c4" : "#687076" },
        ]}
      >
        Villes Favorites
      </Text>
      <View style={styles.grid}>
        {favorites.map((city) => (
          <FavoriteItem
            key={city.id}
            city={city}
            onPress={() => onPressCity(city)}
          />
        ))}
      </View>
    </View>
  );
}

interface FavoriteItemProps {
  city: FavoriteCity;
  onPress: () => void;
}

function FavoriteItem({ city, onPress }: FavoriteItemProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  useEffect(() => {
    let active = true;
    const loadWeather = async () => {
      try {
        const data = await WeatherService.fetchWeather(
          city.latitude,
          city.longitude
        );
        if (active) {
          setWeather(data);
        }
      } catch (err) {
        console.error(`Erreur météo favori ${city.name}:`, err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadWeather();
    return () => {
      active = false;
    };
  }, [city.latitude, city.longitude]);

  return (
    <TouchableOpacity
      style={[
        styles.itemCard,
        isDark ? styles.itemCardDark : styles.itemCardLight,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.cardTopRow}>
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.cityName,
              { color: isDark ? "#ffffff" : colors.text },
            ]}
            numberOfLines={1}
          >
            {city.name}
          </Text>
          <Text
            style={[
              styles.conditionText,
              { color: isDark ? "#8da5c4" : "#687076" },
            ]}
            numberOfLines={1}
          >
            {loading
              ? "Chargement..."
              : weather
              ? weather.current.description
              : "Erreur"}
          </Text>
        </View>

        {!loading && weather && (
          <Ionicons
            name={weather.current.icon as any}
            size={28}
            color={
              isDark
                ? weather.current.icon === "sunny"
                  ? "#ffd60a"
                  : "#a1cedc"
                : "#0a7ea4"
            }
            style={styles.weatherIcon}
          />
        )}
      </View>

      <Text
        style={[styles.itemTemp, { color: isDark ? "#ffffff" : colors.text }]}
      >
        {loading ? "--°" : weather ? `${weather.current.temp}°` : "--°"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 16,
    paddingLeft: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  emptyContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 36,
    paddingHorizontal: 20,
    borderRadius: 28,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#e5e5ea",
    marginVertical: 16,
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },
  itemCard: {
    width: "48.5%",
    borderRadius: 28,
    padding: 16,
    marginBottom: 12,
    height: 125,
    justifyContent: "space-between",
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  itemCardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#f2f2f2",
    shadowColor: "#000000",
  },
  itemCardDark: {
    backgroundColor: "#1c1c1e",
    borderColor: "#2c2c2e",
    shadowColor: "#000000",
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    width: "100%",
  },
  textContainer: {
    flex: 1,
    paddingRight: 4,
  },
  cityName: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  conditionText: {
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2,
    textTransform: "capitalize",
  },
  weatherIcon: {
    marginTop: -2,
  },
  itemTemp: {
    fontSize: 34,
    fontWeight: "600",
    letterSpacing: -1,
  },
});
