import * as helpers from "./system-helper.js";

const FILE_PATH = "./race-data.json";
const url = "https://server-for-test-week-13.onrender.com/api/race";

function startReport() {
    console.log("Pit Stop Queue - Race Team Management System");
    console.log(
        `Race engineer: "Let's check the current queue status on the pit wall."`,
    );
    const data = helpers.getDataFromFile(FILE_PATH);
    console.log(`Race: ${data.raceName}`);
    console.log(`Lap: ${data.currentLap} / ${totalLaps}`);
    console.log(`Total cars in race: ${data.cars.length}`);
    console.log(
        `Pit stops completed: ${data.cars.filter((car) => car.status === "done").length}`,
    );
    console.log(
        `Cars waiting for pit stop: ${data.cars.filter((car) => car.status === "waiting")}`,
    );
    console.log("Next car to enter the pit:");
    console.log(`>> ${data.cars.find((car) => car.status === "waiting")}`);
    console.log("=====================================");
    console.log();
    console.log(
        `Radio message to car ${data.cars.find((car) => car.status === "waiting")}`,
    );
    console.log();
    console.log("--- Search for a car by number ---");
    console.log(data.cars.find((car) => car.carNumber === 44));
    console.log();
}

startReport();
