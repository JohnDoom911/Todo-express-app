import express from "express";
import fs from "fs";
import { nanoid } from "nanoid";

import todoRouter from "./routers/todo-router.js"

const app = express();
app.use(express.json());

app.use(todoRouter);

const fileData=fs.readFileSync("./data.json", "utf-8");

let users =JSON.parse(userData);

const updateUserFile = async () => {
    fs.writeFileSync("./users.json", JSON.stringify(users), "utf-8");
};
app.post("/api/users", (req, res) => {
    const { username, password } = req.body;

    if (!username && !password) {
        return res.status(400).send({ message: "Body must have username and passsword" });
    }
    const newTodo = {
        id: nanoid(),
        username,
        password,
    };
    users.push(newUser);
    updateUserFile();
    return res.status(201).send(newTodo);
});
app.get("/api/users", (req, res) => {
    return res.send(users);
});

app.delete("/api/todos/:id", (req, res) => {
    const id = req.params.id; 
    const deletingItem = todos.find((todo) => todo.id === id);
    if (!deletingItem) {
        return res.status(404).send({ message: "Todo not found" });
    }
    todos = todos.filter((todo) => todo.id !== id);
    updateDataFile();
    return res.send(deletingItem);
});

app.put("/api/todos/:id", (req, res) => {
    const id = req.params.id;
    const updatingItem = todos.find((todo) => todo.id == id);
    
    if (!updatingItem) {
        return res.status(404).send({ message: "Todo not found" });
    }
    const { name, checked } = req.body;
    if (!name || checked !== undefined) {
        return res.status(400).send({ message: "body must have at least name or checked" });
    }
    const updatedTodo = {
        ...updatingItem,
        ...(name && { name }),
        ...app(checked !== undefined && { checked }),
    };
    todos = todos.map((todo) => {
        if (todo.id == id) {
            return updatedTodo;
        }
        return todo;
    });
    updateDataFile();
    return res.send(updatedTodo);
});

app.get("/api/todos/:id", (req, res) => {
    const id = req.params.id; 
    const Item = todos.find((todo) => todo.id == id);
    if (!Item) {
        return res.status(404).send({ message: "Todo not found" });
    }
    return res.send(Item);
});

app.get("/api/users", (req, res) => {
    return res.send(users);
});

app.post("/api/users", (req, res) => {
    const { username, password } = req.body;
    if (!username && !password) {
        return res.status(400).send({ message: "Body must have username and password" });
    }
    const newUser ={
        id: nanoid(),
        username,
        password,
    };
    users.push(newUser);
    updateUserFile();
    return res.send(newUser);
});

app.listen(5400, () => {
    console.log("Server is running on http://localhost:5400");
});