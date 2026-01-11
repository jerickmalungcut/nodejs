//File System Module

const fs = require("fs");

// fs.writeFile("message.txt", "Hello World!", (err) => {
//   if (err) throw err;
//   console.log("The file has been saved!");
// });

fs.readFile("./message.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
}); // <Buffer 75 73 72 3a 78 3a 31 30 30 30 3a 31 30 30 30 3a 55 73 65 72 20 41 3a 2f 68 6f 6d 65 2f 78 3a 2f 62 69 6e 2f 62 61 73 68 0a ... >
