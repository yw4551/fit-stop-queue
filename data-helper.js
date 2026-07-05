import fs from "fs";

export async function writeToFile(filePath, data) {
    try {
        await fs.writeFile(
            filePath,
            JSON.stringify(data, null, 2),
            "utf-8",
            (err) => {
                if (err) {
                    throw new Error(`Error: ${err}`);
                }
            },
        );
        return console.log("Data written to file successfully.");
    } catch (err) {
        console.error(`Error writing to file: ${err}`);
    }
}

export async function appendToFile(filePath, data) {
    try {
        await fs.appendFile(filePath, JSON.stringify(data), "utf-8", (err) => {
            if (err) {
                throw new Error(`Error: ${err}`);
            }
        });
        return console.log("Data added to file successfully.");
    } catch (err) {
        console.error(`Error writing to file: ${err}`);
    }
}

export async function readFile(filePath) {
    try {
        const data = await fs.readFile(filePath, "utf-8", (err) => {
            if (err) throw new Error(`Error: ${err}`);
        });
        return data;
    } catch (err) {
        console.error(`Error reading file: ${err}`);
    }
}

export async function loadDataFromUrl(url) {
    try {
        const data = fetch(
            "https://server-for-test-week-13.onrender.com/api/race",
        )
            .then((data) => data.json())
            .then((data) => {
                return data;
            });
    } catch (err) {
        console.error(`Error loading data from URL: ${err}`);
    }
}
