import type { Service } from "../types/service";

const services: Service[] = [
  {
    id: "home-cleaning",
    name: "Home Cleaning",
    description: "Deep cleaning for bedrooms, bathrooms, kitchen, and living areas.",
    price: 1499
  },
  {
    id: "ac-repair",
    name: "AC Repair",
    description: "Inspection, basic servicing, and repair support for air conditioners.",
    price: 899
  },
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Leak fixes, tap installation, drainage checks, and pipe maintenance.",
    price: 699
  },
  {
    id: "electrician",
    name: "Electrician",
    description: "Switchboard repairs, fan installation, wiring checks, and fixture setup.",
    price: 799
  }
];

export async function fetchServices(): Promise<Service[]> {
  return services;
}

