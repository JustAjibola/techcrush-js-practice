const myProfile ={
    name: "Ajibola",
    age: 24,
    country: "Nigeria",
    hobby: "sleeping"
};

function displayProfile(person) {
    console.log(`My name is ${person.name}, I am ${person.age} years old, I live in ${person.country}, and my hobby is ${person.hobby}.`);
}

displayProfile(myProfile);
