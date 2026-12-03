// Part 1: Node.js Core Modules

// Q1:
console.log("Q1 Answer:");
const path = require("path");
function logCurrentPath() {
  console.log({
    File: __filename,
    Dir: path.dirname(__filename),
  });
}
logCurrentPath();

// Q2:
console.log("\nQ2 Answer:");
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

// Q3:
console.log("\nQ3 Answer:");
const pathObject = {
  dir: "/folder",
  name: "app",
  ext: ".js",
};
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
console.log(buildPath(pathObject));

// Q4:
console.log("\nQ4 Answer:");
function returnFileExt(filePath) {
  return path.extname(filePath);
}
console.log(returnFileExt("docs/readme.md"));

// Q5:
console.log("\nQ5 Answer:");
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}
console.log(parsePath("/home/app/main.js"));

// Q6:
console.log("\nQ6 Answer:");
function absPath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(absPath("/home/user/file.txt"));

// Q7:
console.log("\nQ7 Answer:");
function joinPath(...segments) {
  return path.join(...segments);
}
console.log(joinPath("src", "components", "App.js"));

// Q8:
console.log("\nQ8 Answer:");
function relToAbs(filePath) {
  return path.resolve(filePath);
}
console.log(relToAbs("./index.js"));

// Q9:
console.log("\nQ9 Answer:");
function joinPaths(filePath1, filePath2) {
  return path.join(filePath1, filePath2);
}
console.log(joinPaths("/folder1", "folder2/file.txt"));

// Q10:
console.log("\nQ10 Answer:");
const fs = require("fs");
// function deleteFile(filePath) {
//   fs.unlink(filePath,(error) => {
//     if (error) console.log(error.message) ?? error;
//     console.log(`${path.basename(filePath)} is deleted.`);
//   });
// }
// deleteFile("./file.txt");

// Q11:
console.log("\nQ11 Answer:");
function createFolder(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
  } catch (error) {
    console.log(error.message);
  }
}
createFolder("Sucess");

// Q12:
console.log("\nQ12 Answer:");
const { EventEmitter } = require("events");
const { error } = require("console");
const event = new EventEmitter();
event.on("start", () => {
  console.log("Welcome event triggered!");
});
event.emit("start");

// Q13:
console.log("\nQ13 Answer:");
event.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
event.emit("login", "Ahmed");

// Q14:
console.log("\nQ14 Answer:");
try {
  const text = fs.readFileSync("./notes.txt", "utf8");
  console.log(text);
} catch (error) {
  console.log(error.message);
}

// Q15:
console.log("\nQ15 Answer:");
// fs.writeFile("./async.txt", "Async save", (error) => {
//   if (error) console.log(error.message) ?? error;
//   console.log("File written successfully!");
// });

// Q16:
console.log("\nQ16 Answer:");
function checkDirectory(dirPath) {
    return fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory();
}
console.log(checkDirectory("./notes.txt"));

// Q17:
console.log("\nQ17 Answer:");
const os = require("os");
function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getOSInfo());

// Q18:
console.log("\nQ18 Answer:");
function readFileChunks(filePath) {
    const readStream = fs.createReadStream(filePath, "utf8");
    readStream.on("data", (chunk) => {
        console.log(chunk);
    });
    readStream.on("end", () => {
        console.log("Finished reading file!");
    });
    readStream.on("error", (error) => {
        console.log(error.message);
    });
}
// readFileChunks("./big.txt");

// Q19:
console.log("\nQ19 Answer:");
function copyFile(sourcePath, destPath) {
    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(destPath);
    readStream.pipe(writeStream);
    writeStream.on("finish", () => {
        console.log("File copied successfully!");
    });
    readStream.on("error", (error) => {
        console.log(error.message);
    });
    writeStream.on("error", (error) => {
        console.log(error.message);
    });
}
// copyFile("./source.txt", "./dest.txt");

// Q20:
console.log("\nQ20 Answer:");
const zlib = require("zlib");
const { pipeline } = require("stream");
function compressFile(sourcePath, destPath) {
    pipeline(
        fs.createReadStream(sourcePath),
        zlib.createGzip(),
        fs.createWriteStream(destPath),
        (error) => {
            if (error) {
                console.log(error.message);
                return;
            }
            console.log("File compressed successfully!");
        }
    );
}
compressFile("./data.txt", "./data.txt.gz");