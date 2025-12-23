// This defines the shape of a User object
export interface User {
  id: number;           // Unique identifier
  name: string;         // Full name
  email: string;        // Email address
  phone: string;        // Phone number
  website: string;      // Personal website
  company: {            // Nested object
    name: string;       // Company name
  };
}

