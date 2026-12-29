// Déconnexion du site : efface le cookie de session (pb_session).
// Accessible via  https://shopalveaslive.pages.dev/logout
//   /logout          → déconnecte et revient sur le site
//   /logout?relog=1  → déconnecte puis relance la connexion Twitch (choix du compte),
//                      pratique après un changement de pseudo Twitch
export function onRequest(context) {
  const url = new URL(context.request.url);
  const next = url.searchParams.get("relog") ? "/login?force=1" : "/?logout=1#shop";
  return new Response(null, {
    status: 302,
    headers: {
      "Location": next,
      "Set-Cookie": "pb_session=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; Secure; SameSite=Lax",
      "Cache-Control": "no-store"
    }
  });
}
