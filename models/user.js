const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, // added name
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  balance: { type: Number, default: 5000 },
  portfolio: { type: Map, of: Number, default: {} },
  role: { type: String, default: "user" }
});
