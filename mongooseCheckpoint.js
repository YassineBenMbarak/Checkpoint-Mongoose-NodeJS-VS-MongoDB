/************************************
 * MongoDB & Mongoose Checkpoint
 * Author: Youssef
 ************************************/

// Import required packages
const mongoose = require("mongoose");
require("dotenv").config();

/************************************
 * 1. Connect to MongoDB
 ************************************/
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Connection success / error
mongoose.connection.once("open", () => {
  console.log("✅ Connected to MongoDB");
}).on("error", (err) => {
  console.error("❌ Connection error:", err);
});

/************************************
 * 2. Create Person Schema & Model
 ************************************/

// Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is required
  },
  age: Number,
  favoriteFoods: [String], // array of strings
});

// Create Model
const Person = mongoose.model("Person", personSchema);

/************************************
 * 3. Create and Save One Person
 ************************************/
const person = new Person({
  name: "John",
  age: 25,
  favoriteFoods: ["pizza", "pasta"],
});

person.save(function (err, data) {
  if (err) return console.error(err);
  console.log("🟢 Person saved:", data);
});

/************************************
 * 4. Create Many Records
 ************************************/
const arrayOfPeople = [
  { name: "Mary", age: 30, favoriteFoods: ["burritos", "salad"] },
  { name: "Ali", age: 22, favoriteFoods: ["pizza", "burger"] },
  { name: "Sara", age: 28, favoriteFoods: ["burritos"] },
];

Person.create(arrayOfPeople, function (err, data) {
  if (err) return console.error(err);
  console.log("🟢 Many people created:", data);
});

/************************************
 * 5. Find People by Name
 ************************************/
async function findPeopleByName(personName) {
  try {
    const data = await Person.find({ name: personName });
    console.log("🔍 Found people:", data);
  } catch (err) {
    console.error(err);
  }
}


findPeopleByName("Mary");

/************************************
 * 6. Find One Person by Favorite Food
 ************************************/
async function findOneByFood(food) {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    console.log("🍔 Found one by food:", data);
  } catch (err) {
    console.error(err);
  }
}


findOneByFood("burritos");

/************************************
 * 7. Find Person by ID
 ************************************/
async function findPersonById(personId) {
  try {
    const data = await Person.findById(personId);
    console.log("🆔 Found by ID:", data);
  } catch (err) {
    console.error(err);
  }
}


/************************************
 * 8. Classic Update (Find → Edit → Save)
 ************************************/
async function addHamburger(personId) {
  try {
    const person = await Person.findById(personId);
    person.favoriteFoods.push("hamburger");
    const updatedPerson = await person.save();
    console.log("🍔 Updated:", updatedPerson);
  } catch (err) {
    console.error(err);
  }
}


/************************************
 * 9. Update Using findOneAndUpdate
 ************************************/
async function updateAge(personName) {
  try {
    const data = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    console.log("🔄 Age updated:", data);
  } catch (err) {
    console.error(err);
  }
}


updateAge("Ali");

/************************************
 * 10. Delete One Person by ID
 ************************************/
async function removeById(personId) {
  try {
    const data = await Person.findByIdAndRemove(personId);
    console.log("🗑️ Deleted:", data);
  } catch (err) {
    console.error(err);
  }
}


/************************************
 * 11. Delete Many Documents
 ************************************/
async function removeManyPeople() {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("🧹 Deleted many:", result);
  } catch (err) {
    console.error(err);
  }
}


removeManyPeople();

/************************************
 * 12. Chain Search Query Helpers
 ************************************/
async function queryChain() {
  try {
    const data = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age");

    console.log("🔗 Chain result:", data);
  } catch (err) {
    console.error(err);
  }
}


queryChain();
