import * as fs from "fs";
import * as zlib from "zlib";
import * as bz2 from "unbzip2-stream";
import * as readline from "readline";

async function readBz2File(filePath: string): Promise<void> {
  try {
    // Create a readable stream for the .bz2 file
    const fileStream = fs.createReadStream(filePath);
    // Create a decompression stream using unbzip2-stream
    const decompressedStream = fileStream.pipe(bz2());

    // Use readline to read the decompressed file line by line
    const rl = readline.createInterface({
      input: decompressedStream,
      crlfDelay: Infinity,
    });

    for await (const line of rl) {
      try {
        // Parse the JSON line
        const jsonObject = JSON.parse(line);
        // Process the JSON object (for demonstration, we'll just print it)
        console.log(JSON.stringify(jsonObject, null, 2));
      } catch (jsonError) {
        console.error(`Failed to parse JSON line: ${line}`);
      }
    }

    console.log("File processing completed.");
  } catch (error) {
    console.error(`Error reading the .bz2 file: ${error.message}`);
  }
}

// Usage example: Replace 'path/to/your/file.json.bz2' with the actual file path
const filePath = "path/to/your/file.json.bz2";
readBz2File(filePath);
