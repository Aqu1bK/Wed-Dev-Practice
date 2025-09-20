import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port  = 3000;

app.use(bodyParser.urlencoded())

app.get("/", (req, res) => {
    res.sendFile('index.html', {root: './public'});
})

app.post("/Login",(req, res) => {
    console.log(req.body.email);
    let email = req.body.email;
    res.redirect(`/Hello?email=${encodeURIComponent(email)}`); // safe option protect bugs
    // res.redirect(`/Hello?email=${(email)}`);
    console.log(req.body);
})

app.get("/Hello", (req,res) => {
    res.send(`Hello ${req.query.email}`)
})

app.post

app.listen(port, () => {
    console.log(`Sever is running on port ${port}`);
})