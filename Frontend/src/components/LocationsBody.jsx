import styles from "./LocationsBody.module.scss";
import { GoogleMap, InfoWindowF, MarkerF } from "@react-google-maps/api";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

export function LocationsBody() {
  const [labs, setLabs] = useState([]);
  const [selectedLab, setSelectedLab] = useState(null);
  const [showMarkers, setShowMarkers] = useState(false); // State to delay markers
  const mapRef = useRef(null);

  // Fetch laboratory data
  useEffect(() => {
    axios
      .get("http://localhost:5193/api/laboratories")
      .then((response) => {
        setLabs(response.data);
        setTimeout(() => setShowMarkers(true), 150); // Delay markers by 150ms
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  // Google Maps container style
  const containerStyle = {
    width: "100%",
    height: "100%",
  };

  // Default center of the map
  const defaultCenter = {
    lat: 44.4268, // Default latitude
    lng: 26.1025, // Default longitude
  };

  // Handle marker click
  const handleMarkerClick = (lab) => {
    setSelectedLab(lab);
    if (mapRef.current) {
      mapRef.current.panTo({ lat: lab.latitude, lng: lab.longitude });
    }
  };

  // Handle InfoWindow close
  const handleInfoWindowClose = () => {
    setSelectedLab(null);
    if (mapRef.current) {
      mapRef.current.panTo(defaultCenter); // Optionally pan back to the default center
    }
  };

  return (
    <>
      <div className={styles["location-title"]}>
        <h1>Our ForteRez Laboratories Locations</h1>
        <h2>Find the best option suited for your needs!</h2>
      </div>
      <div className={styles["map-container"]}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={12}
          onLoad={(map) => {
            mapRef.current = map;
            map.panTo(defaultCenter); // Set the initial center of the map
          }}
        >
          {showMarkers &&
            labs.map((lab) => (
              <MarkerF
                key={lab.id}
                position={{ lat: lab.latitude, lng: lab.longitude }}
                onClick={() => handleMarkerClick(lab)}
              />
            ))}

          {selectedLab && (
            <InfoWindowF
              position={{
                lat: selectedLab.latitude,
                lng: selectedLab.longitude,
              }}
              onCloseClick={handleInfoWindowClose}
            >
              <div className={styles["infowindow-container"]}>
                <img
                  src={selectedLab.imageUrl}
                  alt={selectedLab.title}
                  className={styles["infowindow-img"]}
                />
                <h1>
                  <strong>{selectedLab.name}</strong>
                </h1>
                <br />
                <p>{selectedLab.address}</p>
              </div>
            </InfoWindowF>
          )}
        </GoogleMap>
      </div>
    </>
  );
}

export default LocationsBody;