import http from "http";
import 'dotenv/config';
import { app } from "./app";

const PORT = process.env.PORT;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});