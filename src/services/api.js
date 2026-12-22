const API_URL = "http://localhost:3000";

export async function requeteAPI(url, options = {}) {
  const reponse = await fetch(`${API_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const donnees = await reponse.json();

  if (!reponse.ok) {
    throw new Error(
      donnees.message || "Une erreur est survenue"
    );
  }

  return donnees;
}