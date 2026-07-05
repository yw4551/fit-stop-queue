import * as dataHelper from "./data-helper.js";

export async function getFirstData(filePath, url) {
    try {
        const firstData = await dataHelper.loadDataFromUrl(url);
        await dataHelper.writeToFile(filePath, firstData);
    } catch (err) {
        console.error(`Error: ${err}`);
    }
}

export async function getDataFromFile(filePath) {
    console.log("Loading queue data...");
    const data = await dataHelper.readFile(filePath);
    return data;
}

getFirstData(
    "./race-data.json",
    "https://server-for-test-week-13.onrender.com/api/race",
);
