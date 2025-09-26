import users from "./data.js";

// Fungsi untuk menampilkan data
const index = () => {
  console.log("=== Daftar Users ===");
  users.map((user, i) => {
    console.log(
      `${i + 1}. Nama: ${user.nama}, Umur: ${user.umur}, Alamat: ${user.alamat}, Email: ${user.email}`
    );
  });
};

// Fungsi untuk menambahkan data baru
const store = (user) => {
  users.push(user);
  console.log(`✅ Data "${user.nama}" berhasil ditambahkan!`);
};

// Fungsi untuk menghapus data 
const destroy = () => {
  const removed = users.pop();
  if (removed) {
    console.log(`❌ Data "${removed.nama}" berhasil dihapus!`);
  } else {
    console.log("Tidak ada data yang bisa dihapus.");
  }
};

export { index, store, destroy };
