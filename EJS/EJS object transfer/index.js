import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.render('index.ejs', {weekday: 'Monday', month: 'January'});
})

app.listen(port,  () => {
    console.log(`Sever is running on port ${port}`);
})