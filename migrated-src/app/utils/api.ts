// Mock API utilities for authentication and sensor data

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: {
    username: string;
    id: string;
  };
}

export interface SensorData {
  lightgate: {
    status: "ON" | "OFF";
  };
  anemometer: {
    status: "ON" | "OFF";
  };
  temperature: {
    value: number;
    unit: string;
    acceptable: boolean;
  };
  humidity: {
    value: number;
    unit: string;
    acceptable: boolean;
  };
  server: {
    status: "UP" | "DOWN";
  };
  lastUpdate: string;
}

// Mock users database
const mockUsers = [
  { id: "1", username: "admin", password: "admin123" },
  { id: "2", username: "operator", password: "operator123" },
  { id: "3", username: "demo", password: "demo" },
];

// Mock login API
export async function loginApi(credentials: LoginCredentials): Promise<LoginResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = mockUsers.find(
    (u) => u.username === credentials.username && u.password === credentials.password
  );

  if (user) {
    // Store user session in localStorage
    localStorage.setItem("currentUser", JSON.stringify({ username: user.username, id: user.id }));
    return {
      success: true,
      message: "Login successful",
      user: { username: user.username, id: user.id },
    };
  } else if (mockUsers.find((u) => u.username === credentials.username)) {
    return {
      success: false,
      message: "Wrong password",
    };
  } else {
    return {
      success: false,
      message: "User not found",
    };
  }
}

// Mock sensor data API
export async function getSensorData(): Promise<SensorData> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Generate semi-random but realistic sensor data
  const now = new Date();
  const temperature = 20 + Math.random() * 5; // 20-25°C
  const humidity = 40 + Math.random() * 20; // 40-60%

  return {
    lightgate: {
      status: Math.random() > 0.2 ? "ON" : "OFF",
    },
    anemometer: {
      status: Math.random() > 0.3 ? "ON" : "OFF",
    },
    temperature: {
      value: parseFloat(temperature.toFixed(1)),
      unit: "°C",
      acceptable: temperature >= 18 && temperature <= 28,
    },
    humidity: {
      value: parseInt(humidity.toFixed(0)),
      unit: "%",
      acceptable: humidity >= 30 && humidity <= 70,
    },
    server: {
      status: "UP",
    },
    lastUpdate: `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}, ${now.getDate().toString().padStart(2, "0")}/${(now.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${now.getFullYear()}`,
  };
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return localStorage.getItem("currentUser") !== null;
}

// Logout function
export function logout(): void {
  localStorage.removeItem("currentUser");
}

// Get current user
export function getCurrentUser() {
  const userStr = localStorage.getItem("currentUser");
  return userStr ? JSON.parse(userStr) : null;
}
