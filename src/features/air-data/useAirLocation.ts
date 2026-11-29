import { useCallback, useEffect, useRef, useState } from "react";
import type {
  AirQualitySnapshot,
  Coordinates,
  LocationSearchItem,
  NearbyAirResponse,
} from "../../types/air";
import { AirApiError, fetchNearbyAir, searchAirLocations } from "./airApi";

export type GeolocationErrorReason =
  "permission_denied" | "position_unavailable" | "timeout" | "unsupported" | "insecure_context";

export type LocationUiError =
  | { kind: "none" }
  | { kind: "geo"; reason: GeolocationErrorReason }
  | { kind: "search_short" }
  | { kind: "api"; code: AirApiError["code"] };

export interface SelectedLocationLabel {
  mode: "gps" | "manual";
  label: string;
  coordinates: Coordinates;
}

type RetryDescriptor =
  | {
      type: "nearby";
      coords: Coordinates;
      areaMeta: SelectedLocationLabel;
      preferredStationId?: string;
    }
  | { type: "gps"; gpsDisplayLabel: string }
  | { type: "search"; query: string };

const REFRESH_COOLDOWN_MS = 30_000;

export function useAirLocation() {
  // Coordinates live strictly in React memory for the current session; never persisted to storage.
  const [selectedArea, setSelectedArea] = useState<SelectedLocationLabel | null>(null);
  const [nearbyData, setNearbyData] = useState<NearbyAirResponse | null>(null);
  const [activeStationId, setActiveStationId] = useState<string | null>(null);

  const [isLocating, setIsLocating] = useState(false);
  const [isLoadingNearby, setIsLoadingNearby] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const [searchResults, setSearchResults] = useState<LocationSearchItem[] | null>(null);
  const [lastSearchQuery, setLastSearchQuery] = useState<string>("");
  const [uiError, setUiError] = useState<LocationUiError>({ kind: "none" });
  const [cooldownActive, setCooldownActive] = useState(false);

  const nearbyAbortRef = useRef<AbortController | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);
  const lastFailedActionRef = useRef<RetryDescriptor | null>(null);

  useEffect(() => {
    return () => {
      nearbyAbortRef.current?.abort();
      searchAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!cooldownActive) return;
    const timer = window.setTimeout(() => setCooldownActive(false), REFRESH_COOLDOWN_MS);
    return () => window.clearTimeout(timer);
  }, [cooldownActive]);

  const loadNearbyForCoordinates = useCallback(
    async (coords: Coordinates, areaMeta: SelectedLocationLabel, preferredStationId?: string) => {
      nearbyAbortRef.current?.abort();
      const controller = new AbortController();
      nearbyAbortRef.current = controller;

      setIsLoadingNearby(true);
      setUiError({ kind: "none" });
      setSelectedArea(areaMeta);

      try {
        const result = await fetchNearbyAir(coords.latitude, coords.longitude, controller.signal);
        lastFailedActionRef.current = null;
        setNearbyData(result);

        if (preferredStationId) {
          const preferredExists = result.nearbyStations.some(
            (s) => s.station.id === preferredStationId
          );
          setActiveStationId(
            preferredExists ? preferredStationId : (result.selectedStation?.station.id ?? null)
          );
        } else {
          setActiveStationId(result.selectedStation?.station.id ?? null);
        }

        setCooldownActive(true);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        const code = err instanceof AirApiError ? err.code : "network";
        lastFailedActionRef.current = {
          type: "nearby",
          coords,
          areaMeta,
          preferredStationId,
        };
        setUiError({ kind: "api", code });
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingNearby(false);
        }
      }
    },
    []
  );

  const requestMyLocation = useCallback(
    (gpsDisplayLabel: string) => {
      setUiError({ kind: "none" });

      if (typeof window !== "undefined" && !window.isSecureContext) {
        setUiError({ kind: "geo", reason: "insecure_context" });
        return;
      }

      if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
        setUiError({ kind: "geo", reason: "unsupported" });
        return;
      }

      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          setSearchResults(null);
          const coords: Coordinates = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          void loadNearbyForCoordinates(coords, {
            mode: "gps",
            label: gpsDisplayLabel,
            coordinates: coords,
          });
        },
        (geoErr) => {
          setIsLocating(false);
          let reason: GeolocationErrorReason = "position_unavailable";
          if (geoErr.code === geoErr.PERMISSION_DENIED) reason = "permission_denied";
          else if (geoErr.code === geoErr.TIMEOUT) reason = "timeout";
          lastFailedActionRef.current =
            reason === "timeout" || reason === "position_unavailable"
              ? { type: "gps", gpsDisplayLabel }
              : null;
          setUiError({ kind: "geo", reason });
        },
        {
          enableHighAccuracy: false,
          timeout: 12_000,
          maximumAge: 300_000,
        }
      );
    },
    [loadNearbyForCoordinates]
  );

  const submitManualSearch = useCallback(async (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (trimmed.length < 2) {
      setUiError({ kind: "search_short" });
      setSearchResults(null);
      return;
    }

    searchAbortRef.current?.abort();
    const controller = new AbortController();
    searchAbortRef.current = controller;

    setIsSearching(true);
    setUiError({ kind: "none" });
    setLastSearchQuery(trimmed);

    try {
      const response = await searchAirLocations(trimmed, controller.signal);
      const primaryStatus = response.providerStatuses.find((p) => p.provider === "cpcb_datagov");
      if (
        response.results.length === 0 &&
        primaryStatus &&
        primaryStatus.status !== "ok" &&
        primaryStatus.status !== "unconfigured"
      ) {
        const apiCode =
          primaryStatus.status === "rate_limited" ? "rate_limited" : "service_unavailable";
        lastFailedActionRef.current = { type: "search", query: trimmed };
        setUiError({ kind: "api", code: apiCode });
        setSearchResults(null);
        return;
      }
      lastFailedActionRef.current = null;
      setSearchResults(response.results);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      const code = err instanceof AirApiError ? err.code : "network";
      lastFailedActionRef.current = { type: "search", query: trimmed };
      setUiError({ kind: "api", code });
      setSearchResults(null);
    } finally {
      if (!controller.signal.aborted) {
        setIsSearching(false);
      }
    }
  }, []);

  const selectSearchResult = useCallback(
    (item: LocationSearchItem) => {
      setSearchResults(null);
      const displayLabel = [item.city, item.state].filter(Boolean).join(", ") || item.stationName;
      void loadNearbyForCoordinates(
        item.coordinates,
        {
          mode: "manual",
          label: displayLabel,
          coordinates: item.coordinates,
        },
        item.id
      );
    },
    [loadNearbyForCoordinates]
  );

  const refreshCurrentLocation = useCallback(() => {
    if (!selectedArea || cooldownActive || isLoadingNearby) return;
    void loadNearbyForCoordinates(
      selectedArea.coordinates,
      selectedArea,
      activeStationId ?? undefined
    );
  }, [selectedArea, cooldownActive, isLoadingNearby, loadNearbyForCoordinates, activeStationId]);

  const selectAlternativeStation = useCallback((stationId: string) => {
    setActiveStationId(stationId);
  }, []);

  const clearSearchResults = useCallback(() => {
    setSearchResults(null);
    setLastSearchQuery("");
  }, []);

  const canRetryError =
    uiError.kind === "api" ||
    (uiError.kind === "geo" &&
      (uiError.reason === "timeout" || uiError.reason === "position_unavailable"));

  const retryLastAction = useCallback(() => {
    const pending = lastFailedActionRef.current;
    if (!pending) return;
    if (pending.type === "nearby") {
      void loadNearbyForCoordinates(pending.coords, pending.areaMeta, pending.preferredStationId);
    } else if (pending.type === "gps") {
      requestMyLocation(pending.gpsDisplayLabel);
    } else {
      void submitManualSearch(pending.query);
    }
  }, [loadNearbyForCoordinates, requestMyLocation, submitManualSearch]);

  const activeSnapshot: AirQualitySnapshot | null =
    nearbyData?.nearbyStations.find((s) => s.station.id === activeStationId) ??
    nearbyData?.selectedStation ??
    null;

  return {
    selectedArea,
    nearbyData,
    activeSnapshot,
    isLocating,
    isLoadingNearby,
    isSearching,
    searchResults,
    lastSearchQuery,
    uiError,
    cooldownActive,
    canRetryError,
    requestMyLocation,
    submitManualSearch,
    selectSearchResult,
    refreshCurrentLocation,
    selectAlternativeStation,
    clearSearchResults,
    retryLastAction,
  };
}
