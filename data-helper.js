import fs from "fs";

async function writeToFile(filePath, data) {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
        return console.log("Data written to file successfully.");
    } catch (err) {
        console.error(`Error writing to file: ${err}`);
    }
}

async function appendToFile(filePath, data) {
    try {
        await fs.appendFile(filePath, JSON.stringify(data), "utf-8");
        return console.log("Data added to file successfully.");
    } catch (err) {
        console.error(`Error writing to file: ${err}`);
    }
}

async function readFile(filePath) {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return data;
    } catch (err) {
        console.error(`Error reading file: ${err}`);
    }
}

async function loadDataFromUrl(url) {
    try {
        console.log("Loading queue data...");
        const res = await fetch(url);

        if (!res.ok) {
            console.error(`HTTP Error: ${res.status}`);
            return;
        }

        const data = await res.json();
        return data;
    } catch (err) {
        console.error(`Error loading data from URL: ${err}`);
    }
}
