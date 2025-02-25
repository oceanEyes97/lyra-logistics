"use client";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import AnimatedImage from "../Animations/AnimatedImage"; // ✅ Keep your animated wrapper

const GoogleMapComponent = ({ location }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  if (!isLoaded) {
    return (
      <div className="h-64 w-full animate-pulse rounded-lg bg-gray-200">
        Loading Map...
      </div>
    );
  }

  return (
    <AnimatedImage>
      <section className="aspect-[1.5] w-screen max-w-80 rounded-lg md:aspect-square md:max-w-2xl lg:aspect-[1.1] lg:max-w-md xl:max-w-lg">
        <GoogleMap
          mapContainerStyle={{
            width: "100%",
            height: "100%",
            borderRadius: "12px",
          }}
          center={location.coords}
          zoom={17}
          options={{
            disableDefaultUI: false,
            zoomControl: true,
          }}
        >
          {/* ✅ Use OverlayView to render a custom marker */}
          <OverlayView
            position={location.coords}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
          >
            <div className="flex h-10 w-10 items-center justify-center">
              <img
                src="/icons/google-pin.webp"
                alt="Custom Marker"
                className="h-full w-full"
              />
            </div>
          </OverlayView>
        </GoogleMap>
      </section>
    </AnimatedImage>
  );
};

export default GoogleMapComponent;
