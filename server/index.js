const express = require("express");
const app = express();
app.listen(4000);

app.use(express.static("public"));

app.get("/", function (req, res) {
  res.send(render("<h2>HOME</h2>"));
});

app.get("/about", function (req, res) {
  res.send(render("<h2>ABOUT</h2>"));
});

app.get("/contact", function (req, res) {
  res.send(render("<h2>CONTACT</h2>"));
});

function render(content) {
  // Hämta template
  let html = require("fs").readFileSync("template.html").toString();
  html = html.replace("%content%", content);
  return html;
}
