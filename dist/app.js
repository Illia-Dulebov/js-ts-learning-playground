import { createServer } from "node:http";
import TaskManager from "./task-1/tasks-manager.js";
const taskManager = new TaskManager();
const server = createServer((request, response) => {
    response.setHeader("Content-Type", "application/json");
    if (request.method == "GET" && request.url == '/tasks') {
        response.statusCode = 200;
        response.end(JSON.stringify({ tasks: taskManager.getTasks() }));
    }
    else {
        response.statusCode = 404;
        response.end();
    }
});
server.listen(3000);
