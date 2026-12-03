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

const renamedTask = taskManager.renameTask(addedTask.id, "Prepare dinner");
assert.equal(renamedTask.status, "success");

if(renamedTask.status === "success") {
    assert.equal(renamedTask.data.title, "Prepare dinner");
    renamedTask.data.title = 'test';
}

const foundRenamedTask = taskManager.findTask(addedTask.id);
assert.ok(foundRenamedTask);
assert.equal(foundRenamedTask.title, "Prepare dinner");

assert.deepEqual(
    taskManager.renameTask(999, "Unknown"),
    { status: "not_found" }
);

assert.equal(taskManager.completeTask(999), undefined);

assert.deepEqual(
    taskManager.renameTask(addedTask.id, "   "),
    { status: "invalid_title" }
);

assert.deepEqual(
    taskManager.renameTask(addedTask.id, "a".repeat(257)),
    { status: "invalid_title" }
);

const checkTrimTask = taskManager.renameTask(addedTask.id, "  Prepare dinner  ");
if(checkTrimTask.status === "success") {
    assert.equal(checkTrimTask.data.title, "Prepare dinner");
}


console.log("All task manager checks passed.");