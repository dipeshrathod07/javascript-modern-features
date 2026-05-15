// Advanced arrow function examples

const users = [
  { id: 1, name: "Amit", active: true },
  { id: 2, name: "Sara", active: false },
  { id: 3, name: "Neha", active: true }
];

const activeUserNames = users
  .filter(user => user.active)
  .map(user => user.name);
console.log(activeUserNames); // [ 'Amit', 'Neha' ]

const counter = {
  count: 0,
  start() {
    setTimeout(() => {
      this.count += 1;
      console.log(this.count); // 1
    }, 100);
  }
};
counter.start();

const wrongUser = {
  name: "Wrong",
  getName: () => this.name
};
console.log(wrongUser.getName()); // Usually undefined
