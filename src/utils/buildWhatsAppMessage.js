export const buildWhatsAppMessage = ({
  vehicle,
  journeyType,
  pickupLocation,
  destination,
  departureDate,
  returnDate,
  passengers,
  acPreference,
  purpose,
  customerName,
  customerPhone,
  notes,
  useEmoji = false,
}) => {
  const formatDate = (value, fallback) => {
    if (!value) return fallback;

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;

    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsed);
  };

  const vehicleName = String(vehicle?.category ?? vehicle?.title ?? "").trim();

  const journey = journeyType || "N/A";
  const departure = formatDate(departureDate, "N/A");
  const returning =
    journeyType === "Round Trip"
      ? formatDate(returnDate, "Not Selected")
      : "Not Required";

  const ac = acPreference === "Yes" ? "AC" : "Non-AC";

  const travelPurpose =
    purpose && purpose !== "Other"
      ? purpose
      : purpose === "Other"
      ? "Other"
      : "Not Specified";

  const customerNotes = notes?.trim()
    ? notes.trim()
    : "No additional requirements.";

  const divider = useEmoji ? "━━━━━━━━━━━━━━━━━━━━" : "--------------------";
  const labels = useEmoji
    ? {
        enquiry: "🚖 NEW TRAVEL ENQUIRY",
        customer: "👤 Customer Details",
        vehicle: "🚐 Vehicle Required",
        journey: "🛣️ Journey Details",
        pickup: "📍 Pickup:",
        destination: "📍 Destination:",
        type: "🧭 Journey Type:",
        departure: "📅 Departure:",
        return: "📅 Return:",
        passengers: "👥 Passengers:",
        vehicleType: "❄️ Vehicle Type:",
        purpose: "🎯 Purpose:",
        notes: "📝 Additional Notes",
        thankYou: "Thank you 🙏",
      }
    : {
        enquiry: "*NEW TRAVEL ENQUIRY*",
        customer: "*Customer Details*",
        vehicle: "*Vehicle Required*",
        journey: "*Journey Details*",
        pickup: "Pickup:",
        destination: "Destination:",
        type: "Journey Type:",
        departure: "Departure:",
        return: "Return:",
        passengers: "Passengers:",
        vehicleType: "Vehicle Type:",
        purpose: "Purpose:",
        notes: "*Additional Notes*",
        thankYou: "Thank you",
      };

  return `
${labels.enquiry}

${divider}

${labels.customer}

• Name: ${customerName}
• Phone: ${customerPhone}

${divider}

${labels.vehicle}

• ${vehicleName}

${divider}

${labels.journey}

${labels.pickup}
${pickupLocation}

${labels.destination}
${destination}

${labels.type}
${journey}

${labels.departure}
${departure}

${labels.return}
${returning}

${labels.passengers}
${passengers}

${labels.vehicleType}
${ac}

${labels.purpose}
${travelPurpose}

${divider}

${labels.notes}

${customerNotes}

${divider}

Kindly share the best quotation and vehicle availability.

${labels.thankYou}
`.trim();
};