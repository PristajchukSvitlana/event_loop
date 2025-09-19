const API = "https://randomuser.me/api/?results=";

async function randomUserCountry(count = 10) {
    try {
        const response = await fetch(`${API}${count}`);
        const data = await response.json();
        const filteredUsers = data.results.filter(user => user.location.country === "Canada");
        return filteredUsers;
    } catch (error) {
        console.error(error);
    }
}

function userCountries(users) {
    users.forEach(user => {
        console.log(`${user.name.first} ${user.name.last} - ${user.location.country}`);
    });
}

async function renderUserCountries() {
    const canadianUsers = await randomUserCountry(10);
    userCountries(canadianUsers);
}

renderUserCountries();


//renderUserCountries(10);
//console.log(renderUserCountries(10));
async function randomYoungUser(count = 10) {
    try {
        const response = await fetch(`${API}${count}`);
        const data = await response.json();
        const filteredUsers = data.results.sort((a, b) => a.dob.age - b.dob.age)[0];
        return filteredUsers;
    } catch (error) {
        console.error(error);
    }
}

function userYoung(user) {
    console.log(`${user.name.first} ${user.name.last} - ${user.dob.age}`);
}


async function renderUserYoung() {
    const youngUsers = await randomYoungUser(10);
    userYoung(youngUsers);
}
renderUserYoung();

//renderCountUsers(20);
async function randomCountUsers(count = 20) {
    try {
        const response = await fetch(`${API}${count}`);
        const data = await response.json();

        return data.results
    } catch (error) {
        console.error(error);
    }
}

let maleCount = 0;
let femaleCount = 0;

function genderUsers(users) {
    users.forEach(user => {
        if (user.gender === "male") {
            maleCount++
        } else if (user.gender === "female") {
            femaleCount++
        }
    })
    console.log(`Male: ${maleCount}`);
    console.log(`Female: ${femaleCount}`);
}


async function renderCountUsers() {
    const count = await randomCountUsers(20)
    genderUsers(count);
}
renderCountUsers();



//renderUserOlder(15);
async function randomOlderUser(count = 15) {
    try {
        const response = await fetch(`${API}${count}`);
        const data = await response.json();
        const filteredUsers = data.results.filter(user => user.dob.age > 50);
        return filteredUsers;
    } catch (error) {
        console.error(error);
    }
}

function userOlder(users) {
    users.forEach(user => {
        console.log(`${user.name.first} ${user.name.last} - ${user.dob.age}`);
    });
}

async function renderUserOlder() {
    const olderUsers = await randomOlderUser(15);
    userOlder(olderUsers);
}

renderUserOlder();
//renderUserAllCountries(20);
async function randomAllUserCountry(count = 20) {
    try {
        const response = await fetch(`${API}${count}`);
        const data = await response.json();
        const filteredUsers = data.results.filter(user => user.location.country === location.country);
        return filteredUsers;
    } catch (error) {
        console.error(error);
    }
}

function userCountries(users) {
    users.forEach(user => {
        console.log(` ${user.location.country}`);
    });
}

async function renderUserAllCountries() {
    const countries = await randomAllUserCountry(20);
    userCountries(countries);
}

renderUserAllCountries();