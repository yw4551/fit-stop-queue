# Pit Stop Queue

## About The Project

The project is a system that creates a pit stop snapshot of a car race.
<br>
A car goes to the pit stop for:

- replacing tires
- to pump gas
- to fix damage

The pit staff can work on one car in a time and there could be a line of cars waiting to come in.
<br>
The Pit Crew is in charge of calling in cars in to the pit.
<br>
The system can send radio messages to the next car to come in the pit.
<br>
The system can also search for a car by it's number.

## The Report

The report includes the following details:

- Name of the race
- Num of round out of total rounds
- Num of cars in the race
- Num of cars ended in the pit stop in this race
- What cars are waiting to come in to the pit
- The next car to come in to the pit
- Can you send next car a radio message
- Search for car and get car details or error when car not found.

## File Structure

```text
pit-stop-queue/
├── data-helper.js
├── system-helper.js
├── main.js
├── README.md
├── package.json
├── race-data.json
└── .gitignore
```

## How To Run The Project

To run the project you should run the following command in the terminal

```bash
npm i package.json
```

Then run the following command

```bash
node main.js
```
