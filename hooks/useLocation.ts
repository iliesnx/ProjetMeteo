import { useState, useEffect } from "react";
import * as Location from "expo-location";

export interface LocationCoords {
  latitude: number;
  longitude: number;
  cityName: string;
  countryName: string;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const requestLocation = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg(
          "Permission de localisation refusée. Activez-la dans vos réglages pour afficher votre météo locale."
        );
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      let cityName = "Ma Position";
      let countryName = "Géolocalisation actuelle";

      try {
        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
        });

        if (reverseGeocode && reverseGeocode.length > 0) {
          const address = reverseGeocode[0];
          cityName = address.city || address.name || "Ma Position";
          countryName = address.country || "";
        }
      } catch (geocodeError) {
        console.error("Erreur de géocodage inverse:", geocodeError);
      }

      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        cityName,
        countryName,
      });
    } catch (error) {
      console.error("Erreur de géolocalisation:", error);
      setErrorMsg("Impossible de récupérer votre position actuelle.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return { location, errorMsg, loading, refetchLocation: requestLocation };
}
