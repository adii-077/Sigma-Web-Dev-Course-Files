const express = require("express");
const b = require("./routes/blog.js");
const s = require("./routes/shop.js");

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use("/blog", b);
app.use("/shop", s);

app.get("/", (req, res) => {
  console.log("Hey its a get request :))))))))))");
  res.send("Hello World69!");
});
 
app.get("/index", (req, res) => {
  console.log("Hey its an index");
  res.sendFile("./templates/index.html", { root: __dirname });
});
 
app.get("/api", (req, res) => {
  res.json({a:1, b:2, c:3});
});
 
app.post("/", (req, res) => {
  console.log("Hey its a post qwdqwdrequest");
  res.send("Hello World post!");
});

app.put("/", (req, res) => {
  console.log("Hey its a PUT request");
  res.send("Hello World PUT!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
