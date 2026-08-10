import React, { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, DirectionsRenderer, useLoadScript } from '@react-google-maps/api';

const Map = ({ storeAddress }) => {
  const [directions, setDirections] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [distance, setDistance] = useState(null);
  const googleMapsApiKey = 'AIzaSyAetzOQUMXZ0qQzfVoT3zV4-PS1P_rapCE'; 

  const mapContainerStyle = {
    height: '350px',
    width: '100%',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  };

  const mapOptions = {
    disableDefaultUI: true, 
    zoomControl: true, 
    scrollwheel: false, 
    gestureHandling: 'none', 
    draggable: false, 
    disableDoubleClickZoom: true, 
    keyboardShortcuts: false, 
  };

  // Verifica se a API do Google Maps foi carregada
  const { isLoaded } = useLoadScript({
    googleMapsApiKey,
  });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          console.log('Erro ao obter a localização.');
        }
      );
    }
  }, []);

  useEffect(() => {
    if (currentLocation && storeAddress && isLoaded) {
      const directionsService = new window.google.maps.DirectionsService();
      directionsService.route(
        {
          origin: currentLocation,
          destination: storeAddress,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === window.google.maps.DirectionsStatus.OK) {
            setDirections(result);
            const distanceText = result.routes[0].legs[0].distance.text;
            setDistance(distanceText);
          } else {
            console.error(`Erro ao traçar a rota: ${status}`);
          }
        }
      );
    }
  }, [currentLocation, storeAddress, isLoaded]);

  if (!isLoaded) return <div>Carregando mapa...</div>;

  return (
    <>
      <h2 className="text-2xl font-bold text-black mb-6">Como Chegar</h2>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={14}
        center={currentLocation || { lat: -23.55052, lng: -46.633308 }}
        options={mapOptions}
      >
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>
      <p className="text-gray-600 mt-4 text-center">Clique no mapa para direções detalhadas.</p>
      {distance && (
        <div className="mt-6 p-4 bg-white text-black rounded-md shadow-md">
          <p className="font-semibold">Sua distância até a loja: {distance}</p>
        </div>
      )}
    </>
  );
};

export default Map;
