export interface AqiCategory {
  label: string;
  color: string;
  textColor: string;
  bg: string;
  description: string;
}

export function getAqiCategory(usAqi: number): AqiCategory {
  if (usAqi <= 50)
    return {
      label: "Good",
      color: "#22C55E",
      textColor: "text-emerald-500",
      bg: "bg-emerald-500",
      description: "Air quality is satisfactory. Perfect day for outdoor activities.",
    };
  if (usAqi <= 100)
    return {
      label: "Moderate",
      color: "#F59E0B",
      textColor: "text-amber-500",
      bg: "bg-amber-500",
      description: "Acceptable air quality. Unusually sensitive people should consider reducing exertion.",
    };
  if (usAqi <= 150)
    return {
      label: "Unhealthy for Sensitive Groups",
      color: "#F97316",
      textColor: "text-orange-500",
      bg: "bg-orange-500",
      description: "Sensitive groups should reduce prolonged outdoor exertion.",
    };
  if (usAqi <= 200)
    return {
      label: "Unhealthy",
      color: "#EF4444",
      textColor: "text-red-500",
      bg: "bg-red-500",
      description: "Everyone may begin to experience health effects. Consider wearing a mask.",
    };
  if (usAqi <= 300)
    return {
      label: "Very Unhealthy",
      color: "#A855F7",
      textColor: "text-purple-500",
      bg: "bg-purple-500",
      description: "Health alert: avoid strenuous outdoor activities.",
    };
  return {
    label: "Hazardous",
    color: "#7F1D1D",
    textColor: "text-red-900",
    bg: "bg-red-900",
    description: "Health warning of emergency conditions. Stay indoors.",
  };
}

export function aqiPercent(usAqi: number): number {
  return Math.min(100, Math.round((usAqi / 300) * 100));
}
