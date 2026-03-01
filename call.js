const person = { name: "Deepak" };

function greet(city) {
  return `I am ${this.name} from ${city}`;
}

console.log(greet.call(person, "Alwar"));

function greetApply(city, state) {
  return `I am ${this.name}, from ${city}, ${state}`;
}

console.log(greetApply.apply(person, ["Alwar", "Rajasthan"]));

function greetBind(city) {
  console.log(`I am ${this.name} from ${city}`);
}

const greetFn = greetBind.bind(person, "Alwar");
greetFn();
