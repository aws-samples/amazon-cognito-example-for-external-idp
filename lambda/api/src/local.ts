import {expressApp as app} from "./expressApp";
const host = "127.0.0.1";
const port = 3001;
console.warn("WARNING: Local mode does not verify JWT signatures (API Gateway does this when deployed). For local development with test data only.");
app.listen(port, host, () => {
  console.log(`Listening on http://${host}:${port}`);
});