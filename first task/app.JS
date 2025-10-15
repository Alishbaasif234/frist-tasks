let today = new Date()
let ramadan = new Date("17 Feb 2026") 

let currentHours = today.getHours()
let ramadanHours = ramadan.getHours()

let sub = ramadan - today

//  WEEKS
let weeks = Math.floor(sub/(1000*60*60*24*7));
document.write(` Ramadan, there are ${weeks} weeks left! <br />`);

// DAYS

let days = Math.floor(sub/(1000*60*60*24));
document.write(`Ramadan, there are ${days} days left! <br />`);

// HOURS

let hours = Math.floor(sub/(1000*60*60));
document.write(`Ramadan, there are ${hours} hours left! <br />`);

// MINUTES

let minutes = Math.floor(sub/(1000*60));
document.write(`Ramadan, there are ${minutes} minutes left! <br />`);

// SECONDS
let sec = Math.floor(sub/(1000));
document.write(` Ramadan, there are ${sec} seconds left! <br />`);