const API_URL = "https://localhost:7018/api/auth";

export async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache', },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      return data; // Return the token and role on success
    } else {
      // Handle specific error messages from the backend
      const errorMessage = data.message || "An unknown error occurred.";
      console.error("Login failed:", errorMessage);
      throw new Error(errorMessage);
    }
  } catch (err) {
    console.error("Login error:", err.message);
    throw err; // Re-throw the error for the caller to handle
  }
}
