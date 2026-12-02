import app from "./app.js";
import { pool } from "./config/db.js";

await pool.connect();

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});
