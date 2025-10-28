const express = require("express");

const multer = require("multer");

const path = require("path");

const fs = require("fs");

const app = express();

const PORT = process.env.PORT || 3000;

// app.get("/", (req, res) => {
//   res.send("Express & Node App! Updated right now!");
// });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/avatars");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

app.use("/uploads/avatars", express.static("uploads/avatars"));

app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("/", (req, res) => {
  // res.send(`
  // <h1>Multer Test</h1>
  //   <form action="/upload_1" method="POST" enctype="multipart/form-data">
  //     <input type="file" name="myFile" />
  //     <button type="submit">Upload Avatar</button>
  //   </form>

  // `);

  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

app.get("/api/avatars", (req, res) => {
  //res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
  // res.send([`Hello World`, ]);

  // const texts = ['Item1', "Item2", "Item3"];

  // res.json({message : texts});

  fs.readdir("uploads/avatars/", (err, files) => {
    if (err) return res.status(500).json({ error: "Failed to read directory" });
    // res.json({ message: files });
    res.json({ files: files });
  });

  // fs.readdir("uploads/avatars/", (err, files) => {
  //   if (err) return res.status(500).json({ error: "Failed to read directory" });
  //   res.json(files);
  // });
});

app.post("/upload_1", upload.single("myFile"), (req, res) => {
  if (!req.file) {
    return res.send("No file uploaded");
  }
  res.send(`File uploaded successfully: ${req.file.filename}`);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// app.post("/upload-multiple", upload.array("myFiles", 10), (req, res) => {
//   if (!req.files || req.files.length === 0) {
//     return res.send("No files uploaded");
//   }

//   const fileLinks = req.files
//     .map(
//       (file) =>
//         `<li><a href="/uploads/${file.filename}">${file.originalname}</a></li>`,
//     )
//     .join("");

//   res.send(`<h2> Files uploaded successfully:</h2><ul>${fileLinks}</ul>`);
// });

// Generate links for all uploaded files

// import express from 'express';

// import cors from "cors";

// import multer from "multer";

// import Database from "better-sqlite3";

// import path from "path";

// import fs from "fs";

// import dotenv from "dotenv";

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware

// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// // DB setup

// const db = new Database("wardrobe.db");
// db.prepare(`
// CREATE TABLE IF NOT EXISTS items (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   name TEXT,
//   category TEXT,
//   color TEXT,
//   size TEXT,
//   quantity INTEGER,
//   brand TEXT,
//   material TEXT,
//   image_url TEXT,
//   notes TEXT,
//   date_added TEXT DEFAULT CURRENT_TIMESTAMP
// )
// `).run();

// const storage = multer.diskStorage({
//   destination: "uploads/",
//   filename : (req, file, cb) => {
//     cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
//   }
// });

// // Routes
// app.get("/api/items", (req, res) => {
//     const items = db.prepare("SELECT * FROM items").all();
//   res.json(items);
// });

// app.post("/api/items", upload.single("image"),(req, res) => {
//   const { name, category, color, size, quantity, brand, material, notes } = req.body;
//   const image_url = req.file? `/uploads/${req.file.filename}` : null;

//   const stmt = db.prepare(`
//   INSERT INTO items (name, category, color, size, quantity, brand, material, image_url, notes)
//   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `);

//   stmt.run(name, category, color, size, quantity, brand, material, image_url, notes);
//   res.json({message:"Item added successfully"});
// });

// app.delete("/api/items/:id", (req, res) => {
//   const id = req.params.id;
//   db.prepare("DELETE FROM items WHERE id = ?").run(id);
//   res.json({ message: "Item deleted" });
// });

// app.listen(PORT, () => console.log("Server running " + PORT));
