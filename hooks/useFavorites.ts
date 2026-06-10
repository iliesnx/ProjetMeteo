import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface FavoriteCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  region?: string;
}

const STORAGE_KEY = "@favorites_cities";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        setFavorites(JSON.parse(jsonValue));
      } else {
        setFavorites([]);
      }
    } catch (e) {
      console.error("Erreur de chargement des favoris:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const addFavorite = async (city: FavoriteCity) => {
    try {
      const alreadyExists = favorites.some((f) => f.id === city.id);
      if (alreadyExists) return;

      const updated = [...favorites, city];
      setFavorites(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Erreur d'ajout aux favoris:", e);
    }
  };

  const removeFavorite = async (cityId: number) => {
    try {
      const updated = favorites.filter((f) => f.id !== cityId);
      setFavorites(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Erreur de suppression du favori:", e);
    }
  };

  const isFavorite = useCallback(
    (cityId: number): boolean => {
      return favorites.some((f) => f.id === cityId);
    },
    [favorites]
  );

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    isFavorite,
    refreshFavorites: loadFavorites,
  };
}
