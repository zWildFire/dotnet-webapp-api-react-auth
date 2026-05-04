const API_URL = "https://localhost:7018/api/auth";

export async function registerUser(email, password, role) {
  try {
    role = "Patient"; // Set the role to "Patient" by default
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, confirmPassword: password, role }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log('User registered successfully:', data);
      return data; // Return the success response
    } else {
      // Check if the data contains an array of errors
      if (Array.isArray(data)) {
        const errorMessages = data.map((error) => error.description).join('\n');
        console.error('Error registering user:', errorMessages);
        throw new Error(errorMessages);
      } else if (data.errors && Array.isArray(data.errors)) {
        // Handle errors if they are nested under a key like "errors"
        const errorMessages = data.errors.map((error) => error.description).join('\n');
        console.error('Error registering user:', errorMessages);
        throw new Error(errorMessages);
      } else {
        // Handle unexpected error structure
        const errorMessage = data.message || 'An unknown error occurred.';
        console.error('Error registering user:', errorMessage);
        throw new Error(errorMessage);
      }
    }
  } catch (err) {
    console.error('Unexpected error:', err.message);
    throw err; // Re-throw the error for the caller to handle
  }
}