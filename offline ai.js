 export const LOCATIONS = {
  Guntur: { lat: 16.3067, lon: 80.4365, hospitals: ["Guntur GH", "City Hospital"] },
  Rajahmundry: { lat: 17.0005, lon: 81.8040, hospitals: ["Rajahmundry District Hospital"] },
  Rayalaseema: { lat: 13.6277, lon: 79.4193, hospitals: ["SV Medical College"] },
  Nellore: { lat: 14.4426, lon: 79.9865, hospitals: ["AC Subba Reddy Hospital"] }
};

export function getOfflineReply(query, dialect) {
  const q = query.toLowerCase();

  if (q.includes("emergency") || q.includes("hospital")) {
    if (dialect === "rayalaseema") {
      return "Emergency aithe tondaraga daggarlo unna hospital ki vellandi.";
    }

    return "ఎమర్జెన్సీ అయితే త్వరగా దగ్గర్లో ఉన్న హాస్పిటల్ కి వెళ్ళండి.";
  }

  return `ధన్యవాదాలు. వాయిస్ సేతు సహాయం అందుబాటులో ఉంది.`;
}