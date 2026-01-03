'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'

interface JobMapProps {
  latitude: number
  longitude: number
  title: string
  address?: string
}

export function JobMap({ latitude, longitude, title, address }: JobMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check if Google Maps API is available
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

    if (!apiKey || apiKey === 'your_google_maps_api_key') {
      setError('no-api-key')
      return
    }

    // Load Google Maps script
    const loadGoogleMaps = () => {
      if (window.google?.maps) {
        initMap()
        return
      }

      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`
      script.async = true
      script.defer = true
      script.onload = initMap
      script.onerror = () => setError('Failed to load Google Maps')
      document.head.appendChild(script)
    }

    const initMap = () => {
      if (!mapRef.current || !window.google?.maps) return

      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: latitude, lng: longitude },
        zoom: 15,
        disableDefaultUI: true,
        zoomControl: true,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
          },
        ],
      })

      new window.google.maps.Marker({
        position: { lat: latitude, lng: longitude },
        map,
        title,
        animation: window.google.maps.Animation.DROP,
      })

      setMapLoaded(true)
    }

    loadGoogleMaps()
  }, [latitude, longitude, title])

  // Fallback static map preview
  if (error === 'no-api-key') {
    return (
      <div className="relative w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center shadow-lg mb-3">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm font-medium text-gray-700">{title}</p>
          {address && (
            <p className="text-xs text-gray-500 mt-1">{address}</p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            {latitude.toFixed(4)}, {longitude.toFixed(4)}
          </p>
        </div>
        {/* Decorative grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-400" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-64 rounded-xl overflow-hidden">
      {!mapLoaded && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="spinner" />
        </div>
      )}
      <div ref={mapRef} className="w-full h-full" />
    </div>
  )
}

// Add Google Maps types
declare global {
  interface Window {
    google: {
      maps: {
        Map: new (element: HTMLElement, options: object) => object
        Marker: new (options: object) => object
        Animation: {
          DROP: number
        }
      }
    }
  }
}

