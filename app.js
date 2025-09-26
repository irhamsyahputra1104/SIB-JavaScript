import { index, store, destroy } from "./controller.js";

const app = () => {
  console.log("=== Data Awal ===");
  index();

  store({ nama: "User 11", umur: 28, alamat: "Depok", email: "user11@mail.com" });
  store({ nama: "User 12", umur: 29, alamat: "Depok", email: "user12@mail.com" });
  index();

  destroy(); 
  index();
}
app();
