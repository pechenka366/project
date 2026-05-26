import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import L from "leaflet";

// Исправляем проблему с иконками глобально (один раз для всего приложения)
// Это можно вынести в отдельный файл, но для простоты оставим здесь
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

function Map() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Создаем карту
      const map = L.map(mapRef.current).setView([55.751244, 37.618423], 13);
      mapInstanceRef.current = map;

      // Добавляем слой с картой
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Добавляем маркер
      L.marker([55.751244, 37.618423])
        .addTo(map)
        .bindPopup("<b>Наш магазин</b><br/>Москва, Красная площадь, д. 1")
        .openPopup();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} style={{ height: "400px", width: "100%", borderRadius: "10px" }} />;
}

export default Map;