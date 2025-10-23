export function getYouTubeVideoId(url) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname;

    // Ejemplo: https://www.youtube.com/watch?v=4aZr5hZXP_s
    if (host.includes("youtube.com")) {
      return parsedUrl.searchParams.get("v");
    }

    // Ejemplo: https://youtu.be/4aZr5hZXP_s
    if (host.includes("youtu.be")) {
      return parsedUrl.pathname.slice(1);
    }

    return null; // No es una URL válida de YouTube
  } catch (err) {
    console.error("URL inválida:", err);
    return null;
  }
}
