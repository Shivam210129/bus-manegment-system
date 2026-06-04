const connection = require("../database");

exports.addUser = (req, res) => {
  const { name, email } = req.body;

  const sql =
    "INSERT INTO users(name,email) VALUES (?, ?)";

  connection.query(sql, [name, email], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    return res.status(201).json({
      message: "User Added",
      id: result.insertId
    });
  });
};

exports.getUsers = (req, res) => {
  connection.query(
    "SELECT * FROM users",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      return res.status(200).json(result);
    }
  );
};