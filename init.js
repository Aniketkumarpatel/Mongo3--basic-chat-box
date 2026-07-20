const mongoose = require("mongoose");
const Chat = require("./models/Chat.js");

main().then(() => {
  console.log("connection succeful");
});
main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "Aniket",
    to: "Rahul",
    msg: "Hi Rahul, how are you?",
    created_at: new Date(),
  },
  {
    from: "Priya",
    to: "Sneha",
    msg: "Can you send me today's notes?",
    created_at: new Date(),
  },
  {
    from: "Aman",
    to: "Rohit",
    msg: "Let's meet at 5 PM.",
    created_at: new Date(),
  },
  {
    from: "Neha",
    to: "Karan",
    msg: "Happy Birthday! Have a great day.",
    created_at: new Date(),
  },
  {
    from: "Vikas",
    to: "Pooja",
    msg: "The project has been completed.",
    created_at: new Date(),
  },
];
Chat.insertMany(allChats);
