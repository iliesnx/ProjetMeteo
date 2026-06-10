import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WeatherData, getWindDirectionLabel } from "@/services/weatherService";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface WeatherDetailsProps {
  weather: WeatherData;
}

export function WeatherDetails({ weather }: WeatherDetailsProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  const today = weather.daily[0];

  return (
    <View style={styles.container}>
      {/* Grid of Weather Metrics */}
      <View style={styles.grid}>
        {/* Apparent Temp */}
        <View
          style={[
            styles.card,
            isDark ? styles.cardDark : styles.cardLight,
          ]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="thermometer-outline" size={18} color={colors.tint} />
            <Text
              style={[
                styles.cardLabel,
                { color: isDark ? "#9BA1A6" : "#687076" },
              ]}
            >
              Ressenti
            </Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>
            {weather.current.feelsLike}°C
          </Text>
        </View>

        {/* Humidity */}
        <View
          style={[
            styles.card,
            isDark ? styles.cardDark : styles.cardLight,
          ]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="water-outline" size={18} color={colors.tint} />
            <Text
              style={[
                styles.cardLabel,
                { color: isDark ? "#9BA1A6" : "#687076" },
              ]}
            >
              Humidité
            </Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>
            {weather.current.humidity}%
          </Text>
        </View>

        {/* Wind Speed and Direction */}
        <View
          style={[
            styles.card,
            isDark ? styles.cardDark : styles.cardLight,
          ]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="speedometer-outline" size={18} color={colors.tint} />
            <Text
              style={[
                styles.cardLabel,
                { color: isDark ? "#9BA1A6" : "#687076" },
              ]}
            >
              Vent
            </Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>
            {weather.current.windSpeed} km/h
          </Text>
          <Text
            style={[
              styles.cardSubValue,
              { color: isDark ? "#9BA1A6" : "#687076" },
            ]}
            numberOfLines={1}
          >
            {getWindDirectionLabel(weather.current.windDirection)}
          </Text>
        </View>

        {/* Rain (Precipitations) */}
        <View
          style={[
            styles.card,
            isDark ? styles.cardDark : styles.cardLight,
          ]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="rainy-outline" size={18} color={colors.tint} />
            <Text
              style={[
                styles.cardLabel,
                { color: isDark ? "#9BA1A6" : "#687076" },
              ]}
            >
              Pluie (1h)
            </Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>
            {weather.current.rain} mm
          </Text>
        </View>

        {/* Atmospheric Pressure */}
        <View
          style={[
            styles.card,
            isDark ? styles.cardDark : styles.cardLight,
          ]}
        >
          <View style={styles.cardHeader}>
            <Ionicons name="pulse-outline" size={18} color={colors.tint} />
            <Text
              style={[
                styles.cardLabel,
                { color: isDark ? "#9BA1A6" : "#687076" },
              ]}
            >
              Pression
            </Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>
            {weather.current.pressure} hPa
          </Text>
        </View>

        {/* Sunrise & Sunset */}
        {today && (
          <View
            style={[
              styles.card,
              styles.fullWidthCard,
              isDark ? styles.cardDark : styles.cardLight,
            ]}
          >
            <View style={styles.cardHeader}>
              <Ionicons name="sunny-outline" size={18} color={colors.tint} />
              <Text
                style={[
                  styles.cardLabel,
                  { color: isDark ? "#9BA1A6" : "#687076" },
                ]}
              >
                Soleil (Horaires)
              </Text>
            </View>
            <View style={styles.solarRow}>
              <View style={styles.solarItem}>
                <Ionicons name="sunny" size={24} color="#ffd60a" />
                <View style={styles.solarTextContainer}>
                  <Text
                    style={[
                      styles.solarLabel,
                      { color: isDark ? "#9BA1A6" : "#687076" },
                    ]}
                  >
                    Lever
                  </Text>
                  <Text style={[styles.solarValue, { color: colors.text }]}>
                    {today.sunrise}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.solarDivider,
                  { backgroundColor: isDark ? "#2c2c2e" : "#f2f2f7" },
                ]}
              />

              <View style={styles.solarItem}>
                <Ionicons name="moon" size={24} color="#a1cedc" />
                <View style={styles.solarTextContainer}>
                  <Text
                    style={[
                      styles.solarLabel,
                      { color: isDark ? "#9BA1A6" : "#687076" },
                    ]}
                  >
                    Coucher
                  </Text>
                  <Text style={[styles.solarValue, { color: colors.text }]}>
                    {today.sunset}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* 7-Day Forecast */}
      <View
        style={[
          styles.forecastContainer,
          isDark ? styles.cardDark : styles.cardLight,
        ]}
      >
        <Text style={[styles.forecastTitle, { color: colors.text }]}>
          Prévisions sur 7 jours
        </Text>
        {weather.daily.map((day, index) => (
          <View
            key={day.date}
            style={[
              styles.forecastRow,
              { borderBottomColor: isDark ? "#2c2c2e" : "#f2f2f7" },
              index === weather.daily.length - 1 && { borderBottomWidth: 0 },
            ]}
          >
            <Text style={[styles.forecastDate, { color: colors.text }]}>
              {index === 0 ? "Aujourd'hui" : day.date}
            </Text>
            <View style={styles.forecastWeather}>
              <Ionicons
                name={day.icon as any}
                size={22}
                color={isDark ? "#ffd60a" : "#f5b041"}
                style={styles.forecastIcon}
              />
              <Text
                style={[
                  styles.forecastDesc,
                  { color: isDark ? "#9BA1A6" : "#687076" },
                ]}
                numberOfLines={1}
              >
                {day.description}
              </Text>
            </View>
            <Text style={[styles.forecastTemp, { color: colors.text }]}>
              <Text style={{ opacity: 0.6 }}>{day.tempMin}°</Text>
              {" / "}
              <Text style={styles.maxTempText}>{day.tempMax}°</Text>
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  card: {
    width: "48%", // 2 columns minus half gap
    flexGrow: 1,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    minHeight: 96,
  },
  fullWidthCard: {
    width: "100%",
  },
  cardLight: {
    backgroundColor: "#ffffff",
    borderColor: "#f2f2f2",
  },
  cardDark: {
    backgroundColor: "#1c1c1e",
    borderColor: "#2c2c2e",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  cardSubValue: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: "500",
  },
  solarRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginTop: 4,
  },
  solarItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
    justifyContent: "center",
  },
  solarTextContainer: {
    justifyContent: "center",
  },
  solarLabel: {
    fontSize: 11,
    fontWeight: "600",
  },
  solarValue: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 1,
  },
  solarDivider: {
    width: 1,
    height: 30,
  },
  forecastContainer: {
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
  },
  forecastTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
    letterSpacing: -0.5,
  },
  forecastRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  forecastDate: {
    fontSize: 14,
    fontWeight: "600",
    width: 90,
  },
  forecastWeather: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 8,
  },
  forecastIcon: {
    marginRight: 8,
  },
  forecastDesc: {
    fontSize: 13,
    textTransform: "capitalize",
    flex: 1,
  },
  forecastTemp: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
    width: 65,
  },
  maxTempText: {
    fontWeight: "700",
  },
});
