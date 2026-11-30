"use strict";

const express = require("express");
const path = require("node:path");

const app = express();
const port = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => {
  console.log(`Projet Esquive disponible sur http://localhost:${port}`);
});
