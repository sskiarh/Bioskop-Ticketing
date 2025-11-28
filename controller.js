// controller.js
import * as db from "./data.js";

/* ---------------------- STUDIO ---------------------- */
export const getStudios = (req, res) => {
  res.status(200).json({ message: "Daftar studio", data: db.studios });
};

export const createStudio = (req, res) => {
  const { namaStudio, kapasitas, tipe } = req.body;

  if (!namaStudio || !kapasitas || !tipe) {
    return res.status(400).json({ message: "Semua field harus diisi" });
  }

  const newId = db.studios.length
    ? Math.max(...db.studios.map((s) => s.id)) + 1
    : 1;

  const newStudio = { id: newId, namaStudio, kapasitas, tipe };
  db.studios.push(newStudio);

  res.status(201).json({ message: "Studio berhasil ditambahkan", data: newStudio });
};

export const updateStudio = (req, res) => {
  const id = Number(req.params.id);
  const index = db.studios.findIndex((s) => s.id === id);
  if (index === -1) return res.status(404).json({ message: "Studio tidak ditemukan" });

  const { namaStudio, kapasitas, tipe } = req.body;
  db.studios[index] = {
    ...db.studios[index],
    namaStudio: namaStudio ?? db.studios[index].namaStudio,
    kapasitas: kapasitas ?? db.studios[index].kapasitas,
    tipe: tipe ?? db.studios[index].tipe
  };

  res.status(200).json({ message: "Studio diupdate", data: db.studios[index] });
};

export const deleteStudio = (req, res) => {
  const id = Number(req.params.id);

  const digunakan = db.films.some((f) => f.studio === id);
  if (digunakan) {
    return res.status(400).json({ message: "Studio sedang dipakai film, tidak bisa dihapus" });
  }

  db.studios = db.studios.filter((s) => s.id !== id);
  res.status(200).json({ message: "Studio dihapus" });
};

/* ---------------------- FILM ---------------------- */

export const getFilms = (req, res) => {
  const { genre, studio } = req.query;
  let result = db.films;

  if (genre) {
    result = result.filter((f) => f.genre.toLowerCase() === genre.toLowerCase());
  }

  if (studio) {
    result = result.filter((f) => f.studio === Number(studio));
  }

  res.status(200).json({ message: "Daftar film", data: result });
};

export const getFilmById = (req, res) => {
  const id = Number(req.params.id);
  const film = db.films.find((f) => f.id === id);

  if (!film) return res.status(404).json({ message: "Film tidak ditemukan" });

  res.status(200).json({ message: "Film ditemukan", data: film });
};

export const createFilm = (req, res) => {
  const { judul, genre, durasiMenit, ratingUsia, hargaTiket, studio, jadwal } = req.body;

  if (!judul || !genre || !durasiMenit || !ratingUsia || !hargaTiket || !studio || !jadwal) {
    return res.status(400).json({ message: "Semua field wajib diisi" });
  }

  const newId = db.films.length
    ? Math.max(...db.films.map((f) => f.id)) + 1
    : 1;

  const film = {
    id: newId,
    judul,
    genre,
    durasiMenit,
    ratingUsia,
    hargaTiket,
    studio,
    jadwal
  };

  db.films.push(film);
  res.status(201).json({ message: "Film ditambahkan", data: film });
};

export const updateFilm = (req, res) => {
  const id = Number(req.params.id);
  const index = db.films.findIndex((f) => f.id === id);
  if (index === -1) return res.status(404).json({ message: "Film tidak ditemukan" });

  db.films[index] = { ...db.films[index], ...req.body };
  res.status(200).json({ message: "Film diupdate", data: db.films[index] });
};

export const deleteFilm = (req, res) => {
  const id = Number(req.params.id);

  const digunakan = db.orders.some((o) => o.id_film === id);
  if (digunakan) {
    return res.status(400).json({ message: "Film tidak bisa dihapus karena memiliki pesanan" });
  }

  db.films = db.films.filter((f) => f.id !== id);
  res.status(200).json({ message: "Film dihapus" });
};

/* ---------------------- PESANAN ---------------------- */

export const getOrders = (req, res) => {
  const { status } = req.query;
  let result = db.orders;

  if (status) {
    result = result.filter((o) => o.status === status);
  }

  res.status(200).json({ message: "Daftar pesanan", data: result });
};

export const createOrder = (req, res) => {
  const { namaCustomer, id_film, jumlahTiket, jamTayang } = req.body;

  if (!namaCustomer || !id_film || !jumlahTiket || !jamTayang) {
    return res.status(400).json({ message: "Semua field wajib diisi" });
  }

  const film = db.films.find((f) => f.id === Number(id_film));
  if (!film) return res.status(404).json({ message: "Film tidak ditemukan" });

  if (!film.jadwal.includes(jamTayang)) {
    return res.status(400).json({ message: "Jam tayang tidak valid untuk film ini" });
  }

  const totalHarga = film.hargaTiket * jumlahTiket;

  const newId = db.orders.length
    ? Math.max(...db.orders.map((o) => o.id)) + 1
    : 1;

  const newOrder = {
    id: newId,
    namaCustomer,
    id_film,
    jumlahTiket,
    jamTayang,
    totalHarga,
    status: "pending"
  };

  db.orders.push(newOrder);
  res.status(201).json({ message: "Pesanan dibuat", data: newOrder });
};

export const updateOrder = (req, res) => {
  const id = Number(req.params.id);
  const index = db.orders.findIndex((o) => o.id === id);

  if (index === -1) return res.status(404).json({ message: "Pesanan tidak ditemukan" });

  db.orders[index] = { ...db.orders[index], ...req.body };
  res.status(200).json({ message: "Pesanan diupdate", data: db.orders[index] });
};

export const deleteOrder = (req, res) => {
  const id = Number(req.params.id);
  db.orders = db.orders.filter((o) => o.id !== id);

  res.status(200).json({ message: "Pesanan dihapus" });
};
