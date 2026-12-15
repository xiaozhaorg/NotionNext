export function onRequestGet() {
  return new Response("3a8b2549b568ba7fec1a6dcb2d877bf6", {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
