import express from "express";
const app = express();
const port = 3000;

app.get("/get",(req, res) =>{
    res.sendStatus(200);
});

app.post("/post",(req, res) =>{
    res.sendStatus(200);
});

app.put("/put",(req, res) =>{
    res.sendStatus(200);
});

app.patch("/patch",(req, res) =>{
    res.sendStatus(200);
});

app.delete("/delete",(req, res) =>{
    res.sendStatus(200);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})