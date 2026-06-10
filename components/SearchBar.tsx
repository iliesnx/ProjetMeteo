import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WeatherService, CityResult } from "@/services/weatherService";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface SearchBarProps {
  onSelectCity: (city: CityResult) => void;
}

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CityResult[]>([]);
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      const cities = await WeatherService.searchCities(query);
      setResults(cities);
    }, 400); // 400ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleSelect = (city: CityResult) => {
    onSelectCity(city);
    setQuery("");
    setResults([]);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.searchBox,
          isDark ? styles.searchBoxDark : styles.searchBoxLight,
        ]}
      >
        <Ionicons
          name="search-outline"
          size={20}
          color={isDark ? "#9BA1A6" : "#687076"}
          style={styles.searchIcon}
        />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Rechercher une ville..."
          placeholderTextColor={isDark ? "#687076" : "#9BA1A6"}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="words"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setQuery("");
              setResults([]);
            }}
            style={styles.clearButton}
          >
            <Ionicons
              name="close-circle"
              size={18}
              color={isDark ? "#9BA1A6" : "#687076"}
            />
          </TouchableOpacity>
        )}
      </View>

      {results.length > 0 && (
        <View
          style={[
            styles.resultsContainer,
            isDark ? styles.resultsDark : styles.resultsLight,
          ]}
        >
          {results.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.resultItem,
                { borderBottomColor: isDark ? "#2d3033" : "#f0f0f0" },
                index === results.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => handleSelect(item)}
            >
              <Ionicons
                name="location-outline"
                size={18}
                color={colors.tint}
                style={styles.locationIcon}
              />
              <View style={styles.textContainer}>
                <Text style={[styles.cityName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text
                  style={[styles.regionName, { color: isDark ? "#9BA1A6" : "#687076" }]}
                  numberOfLines={1}
                >
                  {item.region ? `${item.region}, ` : ""}{item.country}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={isDark ? "#4e5256" : "#d0d4d6"}
                style={styles.arrowIcon}
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 99,
    marginVertical: 8,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1,
  },
  searchBoxLight: {
    backgroundColor: "#f2f2f7",
    borderColor: "#e5e5ea",
  },
  searchBoxDark: {
    backgroundColor: "#1c1c1e",
    borderColor: "#2c2c2e",
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  clearButton: {
    padding: 4,
  },
  resultsContainer: {
    marginTop: 6,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultsLight: {
    backgroundColor: "#ffffff",
    borderColor: "#e5e5ea",
    shadowColor: "#000000",
  },
  resultsDark: {
    backgroundColor: "#1c1c1e",
    borderColor: "#2c2c2e",
    shadowColor: "#000000",
  },
  resultItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  locationIcon: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: "600",
  },
  regionName: {
    fontSize: 13,
    marginTop: 2,
  },
  arrowIcon: {
    marginLeft: 8,
  },
});
