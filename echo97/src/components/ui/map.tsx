import React from 'react';
import { MapContainer, MapContainerProps, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import { MarkerProps, PopupProps } from 'react-leaflet';
import { cn } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export interface MapProps extends MapContainerProps {
    className?: string;
    children?: React.ReactNode;
    center: [number, number];
}

export const Map = React.forwardRef<any, MapProps>(
    ({ className, children, center, ...props }, ref) => {
        return (
            <MapContainer
                ref={ref}
                center={center}
                zoom={props.zoom || 15}
                className={cn(
                    "h-full w-full rounded-lg overflow-hidden border border-gray-200 shadow-sm",
                    className
                )}
                {...props}
            >
                {children}
            </MapContainer>
        );
    }
);

Map.displayName = "Map";

// MapTileLayer component
export const MapTileLayer: React.FC = () => {
    return (
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
    );
};

// MapMarker component
export const MapMarker: React.FC<MarkerProps> = (props) => {
    return <Marker {...props} />;
};

// MapPopup component
export const MapPopup: React.FC<PopupProps> = ({ children, ...props }) => {
    return <Popup {...props}>{children}</Popup>;
};

// MapZoomControl component
export const MapZoomControl: React.FC = () => {
    return <ZoomControl position="topright" />;
};
