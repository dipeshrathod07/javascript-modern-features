// Advanced destructuring examples

const apiResponse = {
  data: {
    user: {
      id: 10,
      profile: { name: "Divya", email: "divya@example.com" }
    }
  }
};

const { data: { user: { id, profile: { name: userName, email } } } } = apiResponse;
console.log(id, userName, email);

let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1

function connectDatabase({ host = "localhost", port = 5432, secure = false } = {}) {
  console.log(`Connecting to ${host}:${port}, secure=${secure}`);
}
connectDatabase();
connectDatabase({ host: "db.example.com", secure: true });
