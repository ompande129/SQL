const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid"); 

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "Ompande@129",
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};
// let data = [];
// for(let i = 0; i < 100; i++){
//     data.push(getRandomUser());
// }

// let q = "INSERT INTO user(id,username,email,password) VALUES ?";
// let users = [
//   ["1", "abcABC", "abc@gmail.com", "abc123"],
//   ["2", "xyzXYZ", "xyz@gmail.com", "xyz999"],
// ];

// console.log(getRandomUser());

let port = 8080;
app.listen(port, () => {
  console.log("server is listening to port : 8080");
});

app.get("/", (req, res) => {
  let q = "SELECT count(id) FROM user";
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["count(id)"];
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in Db");
  }
  //   res.send("welcome to home page");
});

app.get("/user", (req, res) => {
  let q = "SELECT * FROM user";
  try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      res.render("user.ejs", { users });
      // console.log(id,username,email)
    });
  } catch (err) {
    res.send("some error in Db");
  }
});

app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id = '${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      console.log(result[0]);
      res.render("edit.ejs", { user });
    });
  } catch (err) {
    res, send("some error in Db");
  }
});

app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id = '${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      console.log(req.body);
      let { password: formPass, username: newUserName } = req.body;
      if (formPass != user.password) {
        res.send("WRONG PASSWORD");
      } else {
        let q2 = `UPDATE user SET username ='${newUserName}' WHERE id = '${id}'`;
        connection.query(q2, (err, result) => {
          if (err) throw err;
          res.redirect("/user ");
        });
      }
    });
  } catch (err) {
    res, send("some error in Db");
  }
});

app.get("/user/create", (req, res) => {
  res.render("newUser.ejs");
});

app.post("/user/create", (req, res) => {
  let { username, password, email } = req.body;
  let id = uuidv4();
  console.log(id);
  let q = `INSERT INTO user (id,password,username,email) VALUES ('${id}','${password}','${username}','${email}')`;
  try {
    connection.query(q, (err, result) => {
      if (err) {
        console.log(err)
      };
      res.redirect("/user");
    });
  } catch (err) {
    console.log("something wrong in DB");
  }
});
// try {
//   connection.query(q, [data], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }
// connection.end();
