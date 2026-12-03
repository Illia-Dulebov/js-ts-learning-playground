# Session Notes

Use this file to preserve learning progress between agent chats.

## Current position

- Stage: 1 — Foundations
- Block 1 — JavaScript fundamentals: complete
- Block 2 — TypeScript: core topics and practical reinforcement complete
- Block 3 — Node.js and HTTP: in progress (introductory concepts)
- Covered: inference and annotations, unions, type aliases, interfaces, optional properties, nullability, optional chaining, basic type narrowing, introductory generics, utility types, and class/access-modifier basics
- Current topic: Node.js and HTTP fundamentals for the in-memory task API
- Next: Continue the basic Node.js HTTP API from `GET /tasks`; the learner wants to pause automated testing work for now.
- Status: TypeScript practical reinforcement is complete; Node.js/HTTP concepts have been introduced. Existing task-manager assertions are preserved in `task-manager-tests.ts`.

## Completed exercises

Completed prediction:

```javascript
const user = {
    name: "Illia",
    age: 25
};

const anotherUser = user;

anotherUser.age = 26;

console.log(user.age);
```

Learner predicted that `user.age` would be `26`, and explained that the two bindings reference the same object. Correct.

Follow-up completed prediction:

```javascript
const original = { age: 25 };
const copy = { ...original };

copy.age = 26;

console.log(original.age);
```

Learner predicted that `original.age` would remain `25`, correctly recognizing object spread as creating a separate top-level object.

The learner also correctly reasoned through nested object sharing, arrays and array spread, primitive assignment, object reassignment, and `const` property mutation versus rebinding. There is no outstanding exercise.

## Notes and misconceptions

Spread copies object properties into a new object, so changing a copied top-level property does not change the original.

This concept is often familiar from Dart but is not a framework-specific rule: JavaScript object identity and reference behavior remain the same.

Object spread is shallow: nested objects are copied by reference, not cloned.

Learner correctly predicted that mutating `b.details.score` also changes `a.details.score` because both bindings share the nested `details` object.

Learner correctly predicted that `[...names]` creates a separate top-level array and that `push` mutates only `copiedNames`.

Learner correctly predicted that copying an array of objects with spread creates a separate array but leaves the objects themselves shared.

Learner correctly predicted primitive reassignment behavior: incrementing `anotherScore` does not change `score`.

Learner initially predicted that reassigning `b` also rebinds `a`. The misconception was corrected conceptually: each variable has its own binding, while it may initially reference the same object.

Learner stated that mutating an object through a `const` binding is prohibited. It was clarified that mutation is allowed; rebinding the `const` variable is prohibited.

Learner correctly predicted that assigning `account.balance = 80` mutates the object referenced by a `const` binding.

Learner correctly identified that rebinding `second` is the line that errors. Before that line, `first` has been rebound to `{ value: 3 }`, so its `value` is `3`.

Learner correctly explained block scope and shadowing with `let` and `const`: an inner declaration is a separate binding, and a block-local binding cannot be accessed outside its block.

Learner correctly identified that redeclaring `let` in the same scope is an error, while redeclaring it in a nested block is allowed.

Learner correctly reasoned that function parameters and local variables are scoped to the function: `addTax(100)` returns `110`, while `taxRate` cannot be accessed outside `addTax`.

Learner correctly distinguished a function reference (`showTotal`) from a function call (`showTotal(100)`). They initially expected a function with no `return` to provide its logged value, then correctly predicted that the call logs `110` and evaluates to `undefined`. They correctly identified that `return price * 1.1` provides `110` to the caller.

Learner correctly rewrote a block-bodied arrow function as an expression-bodied arrow function. They predicted that a block-bodied arrow function without an explicit `return` evaluates to `undefined` and that assigning the function to another variable does not change that result when called.

Learner identified `formatName` as the callback passed to `runWithName` and predicted that passing `formatName("Illia")` instead would cause an error. The distinction is that `formatName` passes the function, while `formatName("Illia")` calls it immediately and passes its string result.

Learner correctly predicted the output of a `map` transformation and, after initially thinking it might mutate the original array, correctly predicted that `names` remains `["Ada", "Lin"]`. Reinforce that `map` returns a new array and is for transforming each element.

Learner correctly predicted that filtering `[1, 2, 3, 4]` for even numbers yields `[2, 4]`.

Learner correctly identified that `find` returns the first matching value (`3` for the first number greater than `2`), rather than an array.

Learner correctly predicted that `find` returns `undefined` when no item matches.

Learner correctly identified `0` as the initial accumulator for summation with `reduce`, followed the accumulation to `6`, and chose `1` as the initial value for multiplication.

Learner predicted the counter closure sequence (`1`, then `2`), identified that a separately created counter starts at `1`, and correctly predicted that the original counter's next call returns `3`. This demonstrates that each created counter has its own captured `count`, while repeated calls to the same counter update that state.

Learner correctly predicted that importing the named `double` function as `twice` via `import { double as twice }` still produces `8`. They understand that `twice` is a local alias for the existing named export, not another export that must exist in the source module.

Learner correctly predicted that a default export imported as `multiplyByTwo` produces `8`. Clarify that default imports omit braces and can use a chosen local name, unlike named imports, which use braces and match an exported name (unless aliased).

Learner correctly identified that an `async` function returns a Promise and that awaiting the Promise from `getNumber()` yields the value `42`.

Learner correctly predicted synchronous logs run before the `.then()` callback in the example, yielding `A`, `B`, then `42`.

Learner correctly predicted that the zero-delay timer callback runs after the Promise callback in the example. Explain the complete order as synchronous logs first, then Promise microtasks, then timer callbacks.

Completed the in-memory task-manager exercise. The learner implemented a `TaskManager` with private task and ID state, immutable replacement when completing a task, and copy-returning methods. During review, they recognized that copying an array alone does not copy its task objects. The final implementation returns copies from `addTask`, `findTask`, `completeTask`, and `getCompletedTasks`, and returns `undefined` when completing an unknown ID. The learner reports that the supplied `app.js` assertions all passed.

Started TypeScript fundamentals. Learner correctly reasoned that `let completed = false` infers `boolean` and assigning `"yes"` is rejected by TypeScript. They understand that annotations constrain assignments, function parameters are checked at call sites, and function return types can be inferred or explicitly checked.

Learner correctly identified unions with `|`, and learned that TypeScript's `number` type covers both integers and decimals. A function's inferred return type comes from its return expressions, not simply its input type; for example, both `toUpperCase()` and `toFixed()` return strings.

Learner practiced type aliases for unions and object shapes, and interface syntax for object shapes. An interface's required properties must be present; `extends` adds inherited properties. An optional property (`description?: string`) may be absent and reads as `string | undefined` under strict null checking. It does not get a default value. `null` is only possible if explicitly included in the type.

Clarify literal types when needed: `completed: false` in an interface restricts the property to the literal `false`; `completed: boolean` allows either boolean value. Initializing an object with `completed: false` sets a value; it does not change the property's declared type.

Learner used `typeof` and explicit null/undefined checks to narrow unions. They correctly identified that inside a guard checking an optional string property against `undefined`, the property is a `string`.

Teaching preference reinforced: only assign tasks when the learner likely knows the necessary concepts and syntax; introduce or scaffold unfamiliar syntax first. Do not run code the learner provides unless they explicitly ask.

Lesson stopped after optional chaining and nullability discussion.

Learner correctly narrowed the values of `upper` to `string | undefined` after initially considering `null` as a possible result. They learned that optional chaining short-circuits for both `null` and `undefined` and that this expression does not preserve `null` in `upper`.

Learner also learned the practical narrowing example:

```typescript
const upper = item.description?.toUpperCase();

if (upper !== undefined) {
  console.log(upper.length);
}
```

Inside the guard, TypeScript narrows `upper` to `string`.

They understood the general distinction between `null` and `undefined`: `null` can represent an intentional empty API value, while `undefined` commonly represents absence or lack of assignment. They chose `description: string | null` for an API contract where the property is always present and may be explicitly empty. This is a reasonable choice; the exact distinction should follow the API's actual contract rather than an assumed convention.

## Progress since the previous checkpoint

Optional chaining and nullability were completed before this session. The learner then practiced introductory generics:

- A generic function such as `identity<T>(value: T): T` preserves the input type. TypeScript can infer `T` from arguments or accept an explicit type argument.
- In `pair<T>(first: T, second: T): [T, T]`, different arguments can lead TypeScript to infer a union such as `string | number`; one type parameter does not necessarily mean one narrow concrete type.
- For a generic function returning `T | undefined`, distinguish the inferred `T` from the full result type. For example, `last([42])` has `T = number` and a result type of `number | undefined`.
- Generic constraints use `extends` to require capabilities. A non-generic signature is preferable when the generic parameter does not preserve a type relationship.
- Generic interfaces such as `Box<T>` and `ApiResponse<T>` substitute the supplied type into their members. `ApiResponse<Task[]>` has `data: Task[]`; an empty array is still an array, not `undefined`.

Utility types covered:

- `Partial<T>` makes all properties optional, so `{}` is accepted by the resulting TypeScript type. An API can still reject an empty update at runtime; client-side TypeScript or Dart types do not enforce server rules for all callers.
- `Pick<T, K>` includes all listed keys. For `Pick<Task, "id" | "title">`, both `id` and `title` are required.
- `Omit<T, K>` removes the listed keys; `Omit<Task, "id">` retains the required `title` and `completed` properties.
- `Readonly<T>` prevents reassignment through a readonly reference at compile time, but does not freeze the object at runtime. A mutable alias can still change the same object.
- `Record<Keys, Value>` requires a property for each key in the key union, with values of the specified type. For `Record<"todo" | "done", number>`, both keys are required.

Class basics covered:

- Class fields, constructors, and public-by-default members.
- `private` disallows access outside the class in TypeScript's type checking; JavaScript `#field` syntax provides runtime-private fields. `protected` permits access in the class and subclasses, but not from external code.
- `readonly` prevents reassignment after initialization at compile time.
- Constructor parameter properties such as `constructor(public readonly id: number)` declare and initialize fields. A plain constructor parameter does not create an instance field; this differs from Dart's `this.id` initializing formal.

The learner answered the current intersection exercise correctly: `TaskReference = HasId & HasTitle` requires both `id: number` and `title: string`.

## Progress since the previous checkpoint

Optional chaining and nullability were completed before this session. The learner then practiced introductory generics:

- A generic function such as `identity<T>(value: T): T` preserves the input type. TypeScript can infer `T` from arguments or accept an explicit type argument.
- In `pair<T>(first: T, second: T): [T, T]`, different arguments can lead TypeScript to infer a union such as `string | number`; one type parameter does not necessarily mean one narrow concrete type.
- For a generic function returning `T | undefined`, distinguish the inferred `T` from the full result type. For example, `last([42])` has `T = number` and a result type of `number | undefined`.
- Generic constraints use `extends` to require capabilities. A non-generic signature is preferable when the generic parameter does not preserve a type relationship.
- Generic interfaces such as `Box<T>` and `ApiResponse<T>` substitute the supplied type into their members. `ApiResponse<Task[]>` has `data: Task[]`; an empty array is still an array, not `undefined`.

Utility types covered:

- `Partial<T>` makes all properties optional, so `{}` is accepted by the resulting TypeScript type. An API can still reject an empty update at runtime; client-side TypeScript or Dart types do not enforce server rules for all callers.
- `Pick<T, K>` includes all listed keys. For `Pick<Task, "id" | "title">`, both `id` and `title` are required.
- `Omit<T, K>` removes the listed keys; `Omit<Task, "id">` retains the required `title` and `completed` properties.
- `Readonly<T>` prevents reassignment through a readonly reference at compile time, but does not freeze the object at runtime. A mutable alias can still change the same object.
- `Record<Keys, Value>` requires a property for each key in the key union, with values of the specified type. For `Record<"todo" | "done", number>`, both keys are required.

Class basics covered:

- Class fields, constructors, and public-by-default members.
- `private` disallows access outside the class in TypeScript's type checking; JavaScript `#field` syntax provides runtime-private fields. `protected` permits access in the class and subclasses, but not from external code.
- `readonly` prevents reassignment after initialization at compile time.
- Constructor parameter properties such as `constructor(public readonly id: number)` declare and initialize fields. A plain constructor parameter does not create an instance field; this differs from Dart's `this.id` initializing formal.

The learner answered the current intersection exercise correctly: `TaskReference = HasId & HasTitle` requires both `id: number` and `title: string`.

## Next step

Continue the Node.js/HTTP task API without adding automated tests for now. `TaskManager.getTasks(): Task[]` now returns copied tasks, and `app.ts` serves `GET /tasks` with a JSON response and `404` for other requests. Do not introduce NestJS or a database until the basic HTTP exercise is understood.

## Progress in the current session

- Completed intersection types: `A & B` combines requirements; `A | B` represents alternatives. For a union, only properties guaranteed by every alternative are accessible before narrowing.
- Practiced discriminated unions using shared properties with distinct literal values. A broad `string` discriminator does not identify a specific variant.
- Compared string literal unions and enums: both help TypeScript check values at compile time; enums also create runtime values, and neither automatically validates external runtime data.
- Converted the in-memory task manager to TypeScript. `Task[]` types the collection, lookup/completion methods return `Task | undefined`, and runtime assertions narrow the optional result before property access.
- Set up TypeScript compilation and Node assertions. The learner reports `npm test` now works after Node type definitions were configured correctly.
- The learner initially expected properties from either side of a union to be accessible without narrowing; clarified that a union only guarantees shared properties, and subsequent answers correctly applied discriminated-union narrowing.
- Completed the TypeScript build/runtime checkpoint: `tsc` checks and emits JavaScript; Node executes the output. The learner correctly reasoned that production generally compiles at build/deployment time and Node handles requests, rather than running the compiler per request.
- The learner implemented `renameTask(id, newTitle)` with a discriminated `RenameResult` union. It returns success with copied task data, `not_found` for an unknown ID, or `invalid_title` for an empty/whitespace-only title or a title longer than 256 characters.
- The learner practiced strict narrowing for the success variant and tested copy isolation, unknown IDs, whitespace-only titles, 257-character titles, and title trimming.
- The TypeScript task-manager exercise and assertions compile and pass. The learner requested a project-centered path into Node/HTTP.

## Progress in the current session (2026-12-02)

- Introduced Node.js as the server-side runtime and HTTP as the request/response protocol. Practiced REST methods and resource paths: `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PATCH /tasks/:id`, and `DELETE /tasks/:id`.
- Reviewed common statuses: `200` for successful retrieval (including an empty collection represented by `[]`), `201` for creation, `400` for malformed or invalid request data, and `404` for missing resources/routes. Discussed `204` as success with no response body, often suitable for deletion.
- Chose explicit response envelopes such as `{ "tasks": [] }` and `{ "task": { ... } }`. A successful create response should include the new task, with `201 Created` and optionally a `Location` header.
- Covered parsing path segments and separating `pathname` from query parameters. The learner correctly identified collection vs single-resource routes and the string nature of a path ID.
- Explained that Node receives HTTP request bodies as streams, potentially split into chunks; combine all chunks and parse only after the `end` event. Parsing an incomplete JSON chunk throws, while complete but schema-invalid JSON should be rejected before domain actions.
- Practiced treating parsed request data as `unknown`, narrowing it to a record, and validating that `title` is a string. The learner correctly distinguished valid JSON syntax from invalid domain input and ordered the `POST` flow: route match, read body, parse, validate, call domain method, send response.
- Explained that a listening HTTP server keeps Node's event loop active, so it will not automatically exit after assertions finish. Keep the server entry point separate from `app.ts`, which is currently the assertion runner.
- The learner wants to pause automated test-writing and test-flow changes for now. Preserve the existing runner unchanged; continue with the server and revisit testing later.
- At that checkpoint, `TaskManager` did not yet expose all tasks; the planned exercise was to add a copy-returning `getTasks()` method before creating the HTTP API.

## Progress in the current session (2026-12-03)

- Added `TaskManager.getTasks()` returning a new array of copied task objects.
- Replaced the assertion runner in `app.ts` with a minimal Node HTTP server that handles exact `GET /tasks`, returns `{ tasks: [...] }` with status `200`, and returns `404` for other requests. The prior assertions were preserved in `task-manager-tests.ts`.
- Built and manually verified the server: `GET /tasks` returns an empty task list, and the server stays active while listening.
- Learner understands that one `TaskManager` instance is shared by requests through the request callback's closure, and that Node's event loop invokes the callback for incoming requests.
- Next: Continue incrementally with the HTTP API. The learner is taking a break; do not begin the next lesson until they resume.
