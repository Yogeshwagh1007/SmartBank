// SmartBank API Configuration
// Nginx forwards /api requests to Spring Boot backend

const API_URL = "/api/auth";

// Common POST request function
async function postData(endpoint, data) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        result?.message || `Request failed (${response.status})`
      );
    }

    return result;
  } catch (error) {
    console.error("SmartBank API Error:", error.message);
    throw error;
  }
}

// Register User
export function registerUser(details) {
  return postData("/register", {
    name: details.name.trim(),
    email: details.email.trim().toLowerCase(),
    mobile: details.mobile.trim(),
    password: details.password,
  });
}

// Login User
export function loginUser(email, password) {
  return postData("/login", {
    email: email.trim().toLowerCase(),
    password,
  });
}