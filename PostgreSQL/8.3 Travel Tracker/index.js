import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "password",
  port: 5432,
})

db.connect();

async function visitedCountries() {
  let countries = [];
  const result = await db.query("SELECT * FROM visited_countires;");
  for(let i = 0; i < result.rows.length; i++) {
    countries.push(result.rows[i].country_code);
  }
  // console.log(countries);
  // console.log(result.rows.length)
  return countries;
}

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  //Write your code here.
  let vc = await visitedCountries();
  console.log(vc);
  res.render("index.ejs", {countries: vc, total: vc.length});
});

// app.post("/add", async (req, res) => {
//   // console.log(req.body.country);
//   let cc = req.body.country;
//   await db.query("INSERT INTO visited_countires (country_code) VALUES ($1)", [cc]);
//   res.redirect("/");
// });

app.post("/add", async (req, res) => {
  // console.log(req.body.country);
  let cc = req.body.country;
  const result = await db.query("SELECT country_code FROM countries WHERE country_name = $1 ", [cc]);
  let country_code = result.rows[0].country_code;

  await db.query("INSERT INTO visited_countires (country_code) VALUES ($1)", [country_code]);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
