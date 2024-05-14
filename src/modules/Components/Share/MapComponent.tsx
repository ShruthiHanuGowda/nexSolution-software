import { FunctionComponent } from 'react';
import { Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import { MapContainer } from 'react-leaflet/MapContainer';
import { TLocation } from 'types/business';

import 'leaflet/dist/leaflet.css';

interface Props {
  location: TLocation;
  onLocationChange: (location: TLocation) => void;
}
const MapComponent: FunctionComponent<Props> = ({
  location = {
    latItude: 25.276987,
    longItude: 55.296249,
  },
  onLocationChange,
}) => {
  return (
    <MapContainer
      center={{ lat: location.latItude, lng: location.longItude }}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: '190px', width: '100%' }}
    >
      <TileLayer
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        attribution='© <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
      />
      <LocationMarker onLocationChange={onLocationChange} location={location} />
    </MapContainer>
  );
};

const LocationMarker: FunctionComponent<Props> = ({
  onLocationChange,
  location,
}) => {
  useMapEvents({
    click(e) {
      onLocationChange({ latItude: e.latlng.lat, longItude: e.latlng.lng });
    },
  });

  return location === null ? null : (
    <Marker position={{ lat: location.latItude, lng: location.longItude }}>
      <Popup>You are here</Popup>
    </Marker>
  );
};

export default MapComponent;
