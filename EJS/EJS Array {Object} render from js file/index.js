import express from 'express';

const app = express();
const port = 3000;

let people = [
    {name: 'James', age: 20},
    {name: 'Jane', age: 18},
    {name: 'John', age: 25},
    {name: 'Jim', age: 30},
    {name: 'Jill', age: 27},
    {name: 'Jessie', age: 22},
    {name: 'Jenny', age: 19},
    {name: 'Jerry', age: 21},
]

app.get('/', (req, res) => {
    res.render('index.ejs', {people: people});
});

app.listen(port, () => {
    console.log(`Sever is running on port ${port}`);
});