// data.js

// DATA STUDIO BIOSKOP
export let studios = [
  {
    id: 1,
    namaStudio: "Studio 1",
    kapasitas: 150,
    tipe: "Reguler"
  },
  {
    id: 2,
    namaStudio: "Studio 2",
    kapasitas: 100,
    tipe: "Premiere"
  }
];

// DATA FILM
export let films = [
  {
    id: 1,
    judul: "Avengers: Dawn of AI",
    genre: "Action",
    durasiMenit: 150,
    ratingUsia: "13+",
    hargaTiket: 50000,
    studio: 1,
    jadwal: ["14:00", "17:00", "20:00"]
  },
  {
    id: 2,
    judul: "Love in Campus",
    genre: "Romance",
    durasiMenit: 120,
    ratingUsia: "13+",
    hargaTiket: 40000,
    studio: 2,
    jadwal: ["13:00", "18:00"]
  }
];

// DATA PESANAN
export let orders = [
  {
    id: 1,
    namaCustomer: "Saskia",
    id_film: 1,
    jumlahTiket: 2,
    jamTayang: "17:00",
    totalHarga: 100000,
    status: "pending"
  }
];
