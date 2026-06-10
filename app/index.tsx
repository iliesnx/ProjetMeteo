import React, { useState, useEffect, useCallback } from "react";
import { StyleSheet, View, Text, ScrollView, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useLocation } from "@/hooks/useLocation";
import { useFavorites } from "@/hooks/useFavorites";
import { WeatherService, WeatherData, CityResult } from "@/services/weatherService";
import { SearchBar } from "@/components/SearchBar";
import { CurrentWeatherCard } from "@/components/CurrentWeatherCard";
import { FavoritesList } from "@/components/FavoritesList";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const isDark = colorScheme === "dark";

  const {
    location,
    errorMsg: locationError,
    loading: locationLoading,
    refetchLocation,
  } = useLocation();
  const { favorites, removeFavorite, refreshFavorites } = useFavorites();

  // Rafraîchir les favoris en direct lorsque l'écran revient au premier plan
  useFocusEffect(
    useCallback(() => {
      refreshFavorites();
    }, [refreshFavorites])
  );

  const [localWeather, setLocalWeather] = useState<WeatherData | null>(null);
  const [localWeatherLoading, setLocalWeatherLoading] = useState(false);
  const [localWeatherError, setLocalWeatherError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLocalWeather = async (lat: number, lon: number) => {
    setLocalWeatherLoading(true);
    setLocalWeatherError(null);
    try {
      const data = await WeatherService.fetchWeather(lat, lon);
      setLocalWeather(data);
    } catch (err) {
      setLocalWeatherError("Impossible de charger la météo locale.");
    } finally {
      setLocalWeatherLoading(false);
    }
  };

  useEffect(() => {
    if (location) {
      fetchLocalWeather(location.latitude, location.longitude);
    }
  }, [location]);

  const onRefresh = async () => {
    setRefreshing(true);
    refetchLocation();
    if (location) {
      await fetchLocalWeather(location.latitude, location.longitude);
    }
    setRefreshing(false);
  };

  const handleSelectCity = (
    city:
      | CityResult
      | {
          id: number;
          name: string;
          latitude: number;
          longitude: number;
          country: string;
          region?: string;
        }
  ) => {
    router.push({
      pathname: "/detail",
      params: {
        id: city.id.toString(),
        name: city.name,
        latitude: city.latitude.toString(),
        longitude: city.longitude.toString(),
        country: city.country,
        region: city.region || "",
      },
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.tint}
            colors={[colors.tint]}
          />
        }
      >
        <View style={styles.header}>
          <Text style={[styles.appTitle, { color: colors.text }]}>Météo</Text>
          <Text
            style={[styles.appSubtitle, { color: isDark ? "#9BA1A6" : "#687076" }]}
          >
            Découvrez le temps qu'il fait dans vos villes favorites
          </Text>
        </View>

        <SearchBar onSelectCity={handleSelectCity} />

        <CurrentWeatherCard
          loading={locationLoading || localWeatherLoading}
          error={locationError || localWeatherError}
          weather={localWeather}
          cityName={location?.cityName}
          countryName={location?.countryName}
          onPress={() => {
            if (location) {
              handleSelectCity({
                id: -1,
                name: location.cityName || "Ma Position",
                latitude: location.latitude,
                longitude: location.longitude,
                country: location.countryName || "",
                region: "Localisation actuelle",
              });
            }
          }}
        />

        <FavoritesList
          favorites={favorites}
          onPressCity={handleSelectCity}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 16,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
  },
  appSubtitle: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 18,
  },
});
