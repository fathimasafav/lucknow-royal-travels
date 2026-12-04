"use client";

import { BranchCountry, BranchLocation, COUNTRY_CONFIGS } from "@/data/branches";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";

interface BranchMapClientProps {
  country: BranchCountry;
  branches: BranchLocation[];
  selectedBranch: BranchLocation | null;
  listFocusTrigger: number;
  resetTrigger: number;
  onSelectBranch: (branch: BranchLocation) => void;
}

const BUILDING_ICON_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
  <path d="M10 6h4"/>
  <path d="M10 10h4"/>
  <path d="M10 14h4"/>
  <path d="M10 18h4"/>
</svg>`;

function createBranchMarkerIcon(isSelected: boolean): L.DivIcon {
  return L.divIcon({
    html: `<div class="rt-branch-marker${isSelected ? " rt-branch-marker--active" : ""}">${BUILDING_ICON_SVG}</div>`,
    className: "rt-marker-wrapper",
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

function createClusterIcon(): L.DivIcon {
  return L.divIcon({
    html: `<div class="rt-cluster-marker">${BUILDING_ICON_SVG}</div>`,
    className: "rt-marker-wrapper",
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });
}

interface MapControllerProps {
  country: BranchCountry;
  branches: BranchLocation[];
  selectedBranch: BranchLocation | null;
  listFocusTrigger: number;
  resetTrigger: number;
  onSelectBranch: (branch: BranchLocation) => void;
}

function MapController({
  country,
  branches,
  selectedBranch,
  listFocusTrigger,
  resetTrigger,
  onSelectBranch,
}: MapControllerProps) {
  const map = useMap();
  const clusterGroupRef = useRef<L.MarkerClusterGroup | null>(null);
  const markersByIdRef = useRef<Map<string, L.Marker>>(new Map());
  const prevCountryRef = useRef<BranchCountry>(country);
  const prevResetRef = useRef<number>(resetTrigger);
  const onSelectRef = useRef(onSelectBranch);
  onSelectRef.current = onSelectBranch;

  // Handle container resizing cleanly (e.g., after Framer Motion PageTransition or viewport resize)
  useEffect(() => {
    const container = map.getContainer();
    const invalidate = () => {
      map.invalidateSize({ animate: false });
    };

    const observer = new ResizeObserver(invalidate);
    observer.observe(container);

    const t1 = window.setTimeout(invalidate, 200);
    const t2 = window.setTimeout(invalidate, 600);

    return () => {
      observer.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [map]);

  // Smooth transition when switching countries or resetting view
  useEffect(() => {
    const countryChanged = prevCountryRef.current !== country;
    const resetTriggered = prevResetRef.current !== resetTrigger;

    if (!countryChanged && !resetTriggered) {
      return;
    }

    prevCountryRef.current = country;
    prevResetRef.current = resetTrigger;

    const config = COUNTRY_CONFIGS[country];
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    map.closePopup();
    map.invalidateSize({ animate: false });

    if (prefersReducedMotion) {
      map.setView(config.center, config.zoom, { animate: false });
    } else {
      map.flyTo(config.center, config.zoom, {
        duration: 0.9,
        easeLinearity: 0.25,
      });
    }
  }, [country, resetTrigger, map]);

  // Rebuild clustered markers when country or filtered branches change
  useEffect(() => {
    if (clusterGroupRef.current) {
      map.removeLayer(clusterGroupRef.current);
      clusterGroupRef.current = null;
    }
    markersByIdRef.current.clear();

    const clusterGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
      spiderfyDistanceMultiplier: 1.4,
      removeOutsideVisibleBounds: true,
      maxClusterRadius: 28,
      disableClusteringAtZoom: 11,
      iconCreateFunction: () => createClusterIcon(),
    });

    branches.forEach((branch) => {
      const marker = L.marker([branch.lat, branch.lng], {
        icon: createBranchMarkerIcon(selectedBranch?.id === branch.id),
        title: branch.city,
        alt: branch.city,
      });

      const popupContent = document.createElement("div");
      popupContent.className = "rt-popup-city";
      popupContent.textContent = branch.city;

      marker.bindPopup(popupContent, {
        closeButton: true,
        offset: [0, -4],
      });

      marker.on("click", () => {
        onSelectRef.current(branch);
      });

      markersByIdRef.current.set(branch.id, marker);
      clusterGroup.addLayer(marker);
    });

    clusterGroup.addTo(map);
    clusterGroupRef.current = clusterGroup;

    return () => {
      if (clusterGroupRef.current) {
        map.removeLayer(clusterGroupRef.current);
        clusterGroupRef.current = null;
      }
      markersByIdRef.current.clear();
    };
    // Only rebuild layer group when country or branch list changes; selection icon styling updates separately
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, branches, map]);

  // Update marker active visual state without rebuilding clusters
  useEffect(() => {
    markersByIdRef.current.forEach((marker, id) => {
      marker.setIcon(createBranchMarkerIcon(selectedBranch?.id === id));
    });
  }, [selectedBranch]);

  // Focus map smoothly and open popup when a city is clicked from the list
  useEffect(() => {
    if (!selectedBranch || listFocusTrigger === 0) return;

    const marker = markersByIdRef.current.get(selectedBranch.id);
    const targetZoom = 12;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const openTargetPopup = () => {
      if (!marker) return;
      if (clusterGroupRef.current) {
        clusterGroupRef.current.zoomToShowLayer(marker, () => {
          marker.openPopup();
        });
      } else {
        marker.openPopup();
      }
    };

    const currentCenter = map.getCenter();
    const isNearTarget =
      Math.abs(currentCenter.lat - selectedBranch.lat) < 0.01 &&
      Math.abs(currentCenter.lng - selectedBranch.lng) < 0.01 &&
      map.getZoom() >= 11;

    if (isNearTarget) {
      openTargetPopup();
      return;
    }

    const handleMoveEnd = () => {
      openTargetPopup();
    };

    map.once("moveend", handleMoveEnd);

    if (prefersReducedMotion) {
      map.setView([selectedBranch.lat, selectedBranch.lng], targetZoom, {
        animate: false,
      });
    } else {
      map.flyTo([selectedBranch.lat, selectedBranch.lng], targetZoom, {
        duration: 0.9,
        easeLinearity: 0.25,
      });
    }

    return () => {
      map.off("moveend", handleMoveEnd);
    };
  }, [selectedBranch, listFocusTrigger, map]);

  return null;
}

export function BranchMapClient({
  country,
  branches,
  selectedBranch,
  listFocusTrigger,
  resetTrigger,
  onSelectBranch,
}: BranchMapClientProps) {
  const initialConfig = COUNTRY_CONFIGS[country];

  return (
    <MapContainer
      center={initialConfig.center}
      zoom={initialConfig.zoom}
      minZoom={3}
      maxZoom={18}
      scrollWheelZoom={true}
      className="h-full w-full z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController
        country={country}
        branches={branches}
        selectedBranch={selectedBranch}
        listFocusTrigger={listFocusTrigger}
        resetTrigger={resetTrigger}
        onSelectBranch={onSelectBranch}
      />
    </MapContainer>
  );
}
