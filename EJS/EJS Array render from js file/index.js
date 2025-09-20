import express from 'express';

const app = express();
const port = 3000;

let people = ["Aquib", "Zain", "Zahid", "Zahoor"];

app.get('/', (req, res) => {
    res.render('index.ejs', {people: people});
});

app.listen(port, () => {
    console.log(`Sever is running on port ${port}`);
})