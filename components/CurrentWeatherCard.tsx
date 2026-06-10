import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WeatherData } from "@/services/weatherService";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface CurrentWeatherCardProps {
  loading: boolean;
  error: string | null;
  weather: WeatherData | null;
  cityName?: string;
  countryName?: string;
  onPress: () => void;
}

export function CurrentWeatherCard({
  loading,
  error,
  weather,
  cityName,
  countryName,
  onPress,
}: CurrentWeatherCardProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  if (loading) {
    return (
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight, styles.center]}>
        <ActivityIndicator size="large" color={colors.tint} />
        <Text style={[styles.infoText, { color: colors.text }]}>
          Récupération de votre position...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.card, isDark ? styles.cardDark : styles.cardLight, styles.center]}>
        <Ionicons name="location-outline" size={40} color="#ff4a4a" />
        <Text style={[styles.errorText]}>{error}</Text>
      </View>
    );
  }

  if (!weather) return null;

  const { temp, description, icon, windSpeed, humidity } = weather.current;
  const todayForecast = weather.daily[0];

  return (
    <TouchableOpacity
      style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.header}>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={[styles.title, { color: colors.text }]}>Ma Position</Text>
          <Text
            style={[styles.subtitle, { color: isDark ? "#9BA1A6" : "#687076" }]}
            numberOfLines={1}
          >
            {cityName && countryName
              ? `${cityName}, ${countryName}`
              : cityName || countryName || "Géolocalisation actuelle"}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: isDark ? "rgba(10, 126, 164, 0.2)" : "rgba(10, 126, 164, 0.1)" }]}>
          <Ionicons name="navigate" size={16} color={colors.tint} />
          <Text style={[styles.badgeText, { color: colors.tint }]}>GPS</Text>
        </View>
      </View>

      <View style={styles.mainInfo}>
        <Text style={[styles.temp, { color: colors.text }]}>{temp}°</Text>
        <View style={styles.iconContainer}>
          <Ionicons
            name={icon as any}
            size={68}
            color={isDark ? "#ffd60a" : "#f5b041"}
          />
          <Text style={[styles.desc, { color: colors.text }]}>{description}</Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: isDark ? "#2d3033" : "#f0f0f0" }]} />

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Ionicons
            name="water-outline"
            size={20}
            color={isDark ? "#a1cedc" : "#0a7ea4"}
          />
          <Text style={[styles.detailValue, { color: colors.text }]}>{humidity}%</Text>
          <Text style={[styles.detailLabel, { color: isDark ? "#9BA1A6" : "#687076" }]}>
            Humidité
          </Text>
        </View>

        {todayForecast && (
          <View style={styles.detailItem}>
            <Ionicons
              name="thermometer-outline"
              size={20}
              color={isDark ? "#a1cedc" : "#0a7ea4"}
            />
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {todayForecast.tempMin}° / {todayForecast.tempMax}°
            </Text>
            <Text style={[styles.detailLabel, { color: isDark ? "#9BA1A6" : "#687076" }]}>
              Min / Max
            </Text>
          </View>
        )}

        <View style={styles.detailItem}>
          <Ionicons
            name="speedometer-outline"
            size={20}
            color={isDark ? "#a1cedc" : "#0a7ea4"}
          />
          <Text style={[styles.detailValue, { color: colors.text }]}>
            {windSpeed} km/h
          </Text>
          <Text style={[styles.detailLabel, { color: isDark ? "#9BA1A6" : "#687076" }]}>
            Vent
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    marginVertical: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  cardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#f2f2f2",
    shadowColor: "#000000",
  },
  cardDark: {
    backgroundColor: "#1c1c1e",
    borderColor: "#2c2c2e",
    shadowColor: "#000000",
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 180,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  mainInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  temp: {
    fontSize: 68,
    fontWeight: "200",
    letterSpacing: -2,
  },
  iconContainer: {
    alignItems: "center",
  },
  desc: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
    textTransform: "capitalize",
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  detailItem: {
    alignItems: "center",
    flex: 1,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 6,
  },
  detailLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  infoText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
  },
  errorText: {
    color: "#ff4a4a",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
});
