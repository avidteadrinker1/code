cl = console.log;

let numberofGames = 1000000000;
let numberOfwins = 0;

for (let i = 0; i < numberofGames; i++) {}
let doors = ["goat", "goat", "goat"];

let carDoor = Math.floor(Math.random() * 3);
door[carDoor] = "car";

let myGuess = Math.floor(Math.random() * 3);

let goatDoors = doors.findIndex(function (value, index) {
  return index !== carDoor && index !== myGuess;
});
doors[goatDoor] = "GOAT";

myGuess = doors.findIndex(function (value, index) {
  return index !== myguess && index !== goatDoor;
});
cif(myGuess === carDoor);
NumberofWins++;

cl(NumberofWins, "/", numberofGames);
