const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let tasks = [];

app.get("/", (req, res) => {
    let taskList = tasks.map(task => `<li>${task}</li>`).join("");

    res.send(`
        <html>
        <head>
            <title>Node.js To-Do App</title>
        </head>
        <body>
            <h1>Node.js To-Do Application</h1>

            <form action="/add" method="POST">
                <input type="text" name="task" placeholder="Enter Task" required>
                <button type="submit">Add Task</button>
            </form>

            <h2>Tasks</h2>

            <ul>
                ${taskList}
            </ul>

        </body>
        </html>
    `);
});

app.post("/add", (req, res) => {

    const task = req.body.task;

    if (task) {
        tasks.push(task);
    }

    res.redirect("/");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});