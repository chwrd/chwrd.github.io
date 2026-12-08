"use client";

import { useMemo, useState } from "react";
import { Footer, Header, PageHeader } from "../components/site";
import TravelMap, {
  getCoordinates,
  travelDestinations,
  type TravelDestination,
} from "../components/TravelMap";

type CategoryFilter = "all" | "travel" | "study-abroad";
type DisplayMode = "cards" | "board";

interface TravelViewProps {
  showHeader?: boolean;
  showFooter?: boolean;
}

const homeBase = travelDestinations.find(
  (destination) => destination.categoryGroup === "home"
)!;
const flights = travelDestinations.filter(
  (destination) => destination.categoryGroup !== "home"
);

function getFlightNumber(destination: TravelDestination) {
  const index = flights.findIndex((flight) => flight.id === destination.id);
  return index < 0 ? "CH 000" : `CH ${String(800 + index).padStart(3, "0")}`;
}

function getDistance(destination: TravelDestination) {
  const [longitude1, latitude1] = homeBase.coordinates;
  const [longitude2, latitude2] = destination.coordinates;
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const deltaLatitude = radians(latitude2 - latitude1);
  const deltaLongitude = radians(longitude2 - longitude1);
  const value =
    Math.sin(deltaLatitude / 2) ** 2 +
    Math.cos(radians(latitude1)) *
      Math.cos(radians(latitude2)) *
      Math.sin(deltaLongitude / 2) ** 2;
  const km = Math.round(
    6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value))
  );
  return { km, miles: Math.round(km * 0.621371) };
}

function getFlightTime(miles: number) {
  if (miles === 0) return "—";
  const totalMinutes = Math.round((miles / 540) * 60 + 30);
  return `${Math.floor(totalMinutes / 60)}h ${String(totalMinutes % 60).padStart(2, "0")}m`;
}

export default function TravelView({
  showHeader = true,
  showFooter = true,
}: TravelViewProps = {}) {
  const [selectedId, setSelectedId] = useState<string | null>("tokyo-2027");
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [viewMode, setViewMode] = useState<DisplayMode>("cards");

  const filteredTrips = useMemo(
    () =>
      flights
        .filter((destination) => {
          if (activeFilter === "all") return true;
          return destination.categoryGroup === activeFilter;
        })
        .sort((a, b) => (b.startDate || "").localeCompare(a.startDate || "")),
    [activeFilter]
  );
  const selectedTrip =
    travelDestinations.find((destination) => destination.id === selectedId) ??
    flights[0];
  const distance = selectedTrip ? getDistance(selectedTrip) : { km: 0, miles: 0 };

  const handleCardClick = (destination: TravelDestination) => {
    setSelectedId(destination.id);
    if (window.innerWidth < 768) {
      document
        .getElementById("travel-map-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div id="travel">
      <section className="travel-section page-section">
        {showHeader && <Header />}
        <div className="page-inner travel-inner">
          <PageHeader
            eyebrow="04 // IN-FLIGHT ROUTE NETWORK"
            title="Travel & Study Abroad"
            description="Study Abroad, Academic Exchanges, and travel across East Asia and North America."
            stats={[
              { icon: "✦", value: flights.filter((trip) => trip.categoryGroup === "travel").length, label: "Travel" },
              { icon: "✦", value: flights.filter((trip) => trip.categoryGroup === "study-abroad").length, label: "Study Abroad" },
              { icon: "✦", value: flights.length, label: "Destinations" },
            ]}
          />

          <div className="travel-dashboard" id="travel-map-section">
            <TravelMap
              onSelectDestination={(destination) => setSelectedId(destination?.id ?? null)}
              selectedId={selectedId}
            />
            <aside className="flight-telemetry starlux-card" aria-live="polite">
              <div className="telemetry-heading">
                <span>LIVE FLIGHT TELEMETRY</span>
                <span className="telemetry-category">{selectedTrip?.category}</span>
              </div>
              {selectedTrip && (
                <>
                  <div className="telemetry-destination">
                    <div>
                      <strong>{selectedTrip.iata}</strong>
                      <span className="flight-tag">{getFlightNumber(selectedTrip)}</span>
                      <h2>{selectedTrip.destination}</h2>
                    </div>
                    <time>{selectedTrip.period}</time>
                  </div>
                  <div className="telemetry-grid">
                    <div>
                      <span>GREAT CIRCLE</span>
                      <strong>{distance.miles.toLocaleString()} mi</strong>
                      <small>{distance.km.toLocaleString()} km</small>
                    </div>
                    <div>
                      <span>EST. FLIGHT</span>
                      <strong>{getFlightTime(distance.miles)}</strong>
                      <small>Nonstop · SEA</small>
                    </div>
                    <div className="telemetry-coordinates">
                      <span>COORDINATES</span>
                      <strong>{getCoordinates(selectedTrip)}</strong>
                    </div>
                  </div>
                  <div className="telemetry-notes">
                    <span>MISSION NOTES</span>
                    <p>{selectedTrip.highlights}</p>
                  </div>
                  <div className="telemetry-origin">
                    <span>ORIGIN: SEATTLE (SEA)</span>
                    <span>CH AIRLINES</span>
                  </div>
                </>
              )}
            </aside>
          </div>

          <div className="travel-list-section">
            <div className="travel-list-controls">
              <div className="travel-filters" role="group" aria-label="Filter destinations">
                {([
                  ["all", "All", flights.length],
                  ["travel", "Travel", flights.filter((trip) => trip.categoryGroup === "travel").length],
                  ["study-abroad", "Study Abroad", flights.filter((trip) => trip.categoryGroup === "study-abroad").length],
                ] as const).map(([filter, label, count]) => (
                  <button
                    aria-pressed={activeFilter === filter}
                    className={`travel-filter-chip${activeFilter === filter ? " active" : ""}`}
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    type="button"
                  >
                    {label} ({count})
                  </button>
                ))}
              </div>

              <div className="travel-view-toggle" role="group" aria-label="Destination display">
                {(["cards", "board"] as const).map((mode) => (
                  <button
                    aria-pressed={viewMode === mode}
                    className={`travel-toggle-btn${viewMode === mode ? " active" : ""}`}
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    type="button"
                  >
                    {mode === "cards" ? "Cards" : "Departure Board"}
                  </button>
                ))}
              </div>
            </div>

            {viewMode === "cards" ? (
              <div className="travel-cards-grid">
                {filteredTrips.map((trip) => {
                  const tripDistance = getDistance(trip);
                  return (
                    <button
                      aria-pressed={selectedId === trip.id}
                      className={`travel-card starlux-card${selectedId === trip.id ? " selected" : ""}${trip.isUpcoming ? " upcoming" : ""}`}
                      key={trip.id}
                      onClick={() => handleCardClick(trip)}
                      type="button"
                    >
                      <span className="travel-card-header">
                        <span className="travel-card-badge">{trip.category}</span>
                        <time className="travel-card-period">{trip.period}</time>
                      </span>
                      <span className="travel-card-route">
                        <strong>{trip.iata}</strong>
                        <span className="flight-tag">{getFlightNumber(trip)}</span>
                      </span>
                      <span className="travel-card-title">{trip.destination}</span>
                      <span className="travel-card-highlights">{trip.highlights}</span>
                      <span className="travel-card-footer">
                        <span>{getCoordinates(trip)}</span>
                        <span>SEA → {trip.iata} · {tripDistance.miles.toLocaleString()} mi</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="travel-table-container starlux-card">
                <table className="travel-table">
                  <thead>
                    <tr>
                      <th>Flight</th>
                      <th>IATA</th>
                      <th>Destination</th>
                      <th>Category</th>
                      <th>Schedule</th>
                      <th>Coordinates</th>
                      <th>Distance</th>
                      <th>Mission notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrips.map((trip) => {
                      const tripDistance = getDistance(trip);
                      return (
                        <tr
                          className={selectedId === trip.id ? "selected-row" : ""}
                          key={trip.id}
                        >
                          <td className="flight-number">{getFlightNumber(trip)}</td>
                          <td>{trip.iata}</td>
                          <td>
                            <button
                              className="travel-table-select"
                              onClick={() => handleCardClick(trip)}
                              type="button"
                            >
                              {trip.destination}
                            </button>
                          </td>
                          <td>{trip.category}</td>
                          <td>{trip.period}</td>
                          <td>{getCoordinates(trip)}</td>
                          <td>{tripDistance.miles.toLocaleString()} mi</td>
                          <td className="travel-table-desc">{trip.highlights}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
      {showFooter && <Footer standalone={false} />}
    </div>
  );
}
