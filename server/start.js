import { createApp } from "./server.js";

const app = createApp("./server/tasks.db");

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port $DIL3`);
});