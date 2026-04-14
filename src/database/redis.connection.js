import { createClient } from "redis";

const client = createClient({
  url: "rediss://default:gQAAAAAAASaTAAIncDJmMWU3OWUyMDYzMmE0N2Y5ODVjOGZmYmNmNGUxMDlmOXAyNzU0MTE@welcome-chigger-75411.upstash.io:6379",
});

client.on("error", function (err) {
  throw err;
});
await client.connect();

export default client;
