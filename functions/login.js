// Démarre la connexion Twitch : redirige le viewer vers la page d'autorisation Twitch.
// Accessible via  https://shopalveaslive.pages.dev/login
export function onRequest(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const redirectUri = url.origin + "/auth";

  // On demande juste l'identité de base du viewer (son pseudo Twitch).
  const authUrl =
    "https://id.twitch.tv/oauth2/authorize" +
    "?client_id=" + encodeURIComponent(env.TWITCH_CLIENT_ID) +
    "&redirect_uri=" + encodeURIComponent(redirectUri) +
    "&response_type=code" +
    "&scope=" + encodeURIComponent("user:read:email") +
    // ?force=1 : Twitch redemande quel compte utiliser (après une déconnexion / un changement de pseudo)
    (url.searchParams.get("force") ? "&force_verify=true" : "");

  return Response.redirect(authUrl, 302);
}
