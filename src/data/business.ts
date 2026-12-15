export const BUSINESS = {
  name: "SOFLO MECHANIC",
  descriptor: "AUTO REPAIR & SERVICE",
  phoneDisplay: "305-527-7233",
  phoneHref: "tel:+13055277233",
  address: "14224 SW 142nd Ave, Miami, FL 33186, United States",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=14224+SW+142nd+Ave+Miami+FL+33186",
  website: "https://soflomechanic.com",
} as const;

export const SERVICE_ZIPS = [
  "33193",
  "33183",
  "33173",
  "33186",
  "33176",
  "33156",
  "33177",
  "33157",
  "33189",
  "33190",
  "33170",
  "33031",
  "33032",
  "33030",
  "33039",
  "33033",
  "33035",
] as const;

export type ServiceType = "towing" | "mechanic" | "not-sure";
