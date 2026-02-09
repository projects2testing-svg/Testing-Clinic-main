import clinicConfig from "./clinic.json";

export interface ServiceItem {
  name: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  items: ServiceItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string | null;
}

export interface Testimonial {
  name: string;
  rating: number;
  text: string;
  treatment: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface ClinicConfig {
  clinic: {
    name: string;
    logo?: string;
    tagline: string;
    description: string;
    foundedYear: number;
    patientsServed: string;
    yearsExperience: string;
    satisfactionRate: string;
  };
  contact: {
    phone: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    };
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  services: Service[];
  team: TeamMember[];
  testimonials: Testimonial[];
  features: Feature[];
  footer: {
    credit: string;
    creditLink: string;
  };
}

export function useClinicConfig(): ClinicConfig {
  return clinicConfig as ClinicConfig;
}

export default clinicConfig as ClinicConfig;
