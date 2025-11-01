// redirect.ts

// Define the redirect URL
const redirectUrl = "https://indd.adobe.com/view/c88b4936-8012-4923-abc9-6e12cfe6599f"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
