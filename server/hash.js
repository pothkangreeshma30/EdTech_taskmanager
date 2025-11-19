const bcrypt = require("bcrypt");

const password = "123456"; // <-- this will be the teacher's login password
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error(err);
  } else {
    console.log("Hashed password:", hash);
  }
});
