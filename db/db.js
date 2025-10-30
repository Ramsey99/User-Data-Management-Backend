const mongoose = require("mongoose");

module.exports = mongoose
  .connect(process.env.ATLAS_DBURL)
  .then(() => {
    console.log("DB is connected");
  })
  .catch((error) => {
    console.log(error);
  });
