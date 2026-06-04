const connection = require("../database");

exports.addBus = (req, res) => {
  const {
    bus_name,
    total_seats,
    available_seats
  } = req.body;

  const sql =
    "INSERT INTO buses(bus_name,total_seats,available_seats) VALUES (?, ?, ?)";

  connection.query(
    sql,
    [bus_name, total_seats, available_seats],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      return res.status(201).json({
        message: "Bus Added",
        id: result.insertId
      });
    }
  );
};

exports.getAvailableBuses = (req, res) => {
  const seats = req.params.seats;

  const sql =
    "SELECT * FROM buses WHERE available_seats > ?";

  connection.query(
    sql,
    [seats],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      return res.status(200).json(result);
    }
  );
};