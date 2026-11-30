import assert from "node:assert/strict";
import TaskManager from "./task-1/tasks-manager.js";

const taskManager = new TaskManager();

const addedTask = taskManager.addTask("Cook dinner");
addedTask.title = "Changed outside";

const foundTask1 = taskManager.findTask(addedTask.id);
assert.ok(foundTask1);
assert.equal(foundTask1.title, "Cook dinner");

const completedTask = taskManager.completeTask(addedTask.id);
assert.ok(completedTask);
assert.equal(completedTask.completed, true);

completedTask.title = "Changed again";
const foundTask2 = taskManager.findTask(addedTask.id);
assert.ok(foundTask2);
assert.equal(foundTask2.title, "Cook dinner");
assert.equal(foundTask2.completed, true);

const completedTasks = taskManager.getCompletedTasks();
assert.equal(completedTasks.length, 1);

completedTasks[0].title = "Changed in list";
completedTasks.pop();

const freshCompletedTasks = taskManager.getCompletedTasks();
assert.equal(freshCompletedTasks.length, 1);
assert.equal(freshCompletedTasks[0].title, "Cook dinner");

assert.equal(taskManager.completeTask(999), undefined);

console.log("All task manager checks passed.");