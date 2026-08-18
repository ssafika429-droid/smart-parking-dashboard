# 🚗 Smart Parking System

Smart Parking System adalah sistem monitoring parkir berbasis **IoT** yang digunakan untuk memantau ketersediaan slot parkir secara **real-time**.

Sistem menggunakan **ESP32 yang disimulasikan melalui Wokwi** untuk membaca kondisi setiap slot parkir. Data kemudian dikirim ke **ThingSpeak** dan ditampilkan pada **Web Dashboard**.

## ✨ Fitur

* 🅿️ Monitoring 4 slot parkir
* 🔴 Indikator slot **TERISI**
* 🟢 Indikator slot **KOSONG**
* 📊 Menampilkan jumlah slot kosong
* 🚗 Menampilkan jumlah slot terisi
* 📈 Menghitung persentase occupancy
* 🚫 Memberikan status **PARKIR PENUH**
* ✅ Memberikan status **SLOT TERSEDIA**
* 📡 Mengirim data IoT ke ThingSpeak
* 🌐 Menampilkan grafik data dari ThingSpeak
* 🔄 Dashboard diperbarui secara otomatis setiap 20 detik
* 🧪 Dapat disimulasikan menggunakan Wokwi

## 🛠️ Teknologi yang Digunakan

| Teknologi  | Fungsi                                     |
| ---------- | ------------------------------------------ |
| ESP32      | Mikrokontroler                             |
| Wokwi      | Simulasi perangkat IoT                     |
| ThingSpeak | Penyimpanan dan monitoring data IoT        |
| HTML       | Struktur dashboard                         |
| CSS        | Tampilan dashboard                         |
| JavaScript | Mengambil dan mengolah data ThingSpeak     |
| REST API   | Komunikasi antara dashboard dan ThingSpeak |

## 🔄 Alur Sistem

```text
Sensor / Input
      ↓
    ESP32
      ↓
    Wokwi
      ↓
   ThingSpeak
      ↓
 ThingSpeak API
      ↓
 Web Dashboard
```

ESP32 membaca kondisi dari 4 slot parkir.

Setiap slot memiliki nilai:

```text
0 = KOSONG
1 = TERISI
```

Data slot dikirim ke ThingSpeak menggunakan beberapa field.

## 📊 Struktur Data ThingSpeak

Channel ThingSpeak menggunakan struktur berikut:

| Field   | Data               |
| ------- | ------------------ |
| Field 1 | Status Slot 1      |
| Field 2 | Status Slot 2      |
| Field 3 | Status Slot 3      |
| Field 4 | Status Slot 4      |
| Field 5 | Jumlah Slot Kosong |
| Field 6 | Jumlah Slot Terisi |

Contoh:

```text
Field 1 = 1
Field 2 = 0
Field 3 = 1
Field 4 = 0
Field 5 = 2
Field 6 = 2
```

Artinya:

* Slot 1 → Terisi
* Slot 2 → Kosong
* Slot 3 → Terisi
* Slot 4 → Kosong
* Slot kosong → 2
* Slot terisi → 2
* Occupancy → 50%

## 📁 Struktur Project

```text
smart-parking/
│
├── index.html
├── style.css
├── script.js
├── wokwi/
│   ├── diagram.json
│   └── wokwi.toml
│
└── README.md
```

> Nama file Wokwi dapat disesuaikan dengan struktur project yang digunakan.

## 🌐 Web Dashboard

Dashboard menampilkan:

### Slot Parkir

Setiap slot akan menampilkan status:

```text
🟢 KOSONG
```

atau

```text
🔴 TERISI
```

### Ringkasan Parkir

Dashboard menampilkan:

* Jumlah slot kosong
* Jumlah slot terisi
* Persentase occupancy

Rumus occupancy:

```text
Occupancy = (Jumlah Slot Terisi / Total Slot) × 100%
```

Dengan 4 slot:

```text
Occupancy = (Terisi / 4) × 100%
```

### Status Parkir

Jika seluruh slot terisi:

```text
🚫 PARKIR PENUH
```

Jika masih terdapat slot kosong:

```text
✅ SLOT TERSEDIA
```

## 📡 ThingSpeak

Dashboard mengambil data terbaru dari ThingSpeak menggunakan API.

Konfigurasi pada `script.js`:

```javascript
const channelID = "3424108";
const readAPI = "VMV4PVJL9QG4RELV";
```

Dashboard mengambil data terbaru menggunakan endpoint:

```text
channels/{channelID}/feeds/last.json
```

Data kemudian diproses oleh JavaScript untuk memperbarui tampilan dashboard.

## 🧪 Simulasi Menggunakan Wokwi

Project dapat dijalankan menggunakan **Wokwi** untuk mensimulasikan ESP32 dan sensor/input parkir tanpa menggunakan perangkat keras secara langsung.

Langkah umum:

1. Buka project Wokwi.
2. Jalankan simulasi ESP32.
3. Ubah kondisi sensor pada masing-masing slot.
4. ESP32 membaca status slot.
5. Data dikirim ke ThingSpeak.
6. ThingSpeak menyimpan data.
7. Dashboard mengambil data terbaru melalui API.
8. Status parkir diperbarui pada dashboard.

## ▶️ Menjalankan Web Dashboard

1. Clone repository:

```bash
git clone https://github.com/ssafika429-droid/smart-parking-dashboard
```

2. Masuk ke folder project:

```bash
cd smart-parking
```

3. Jalankan `index.html` menggunakan browser atau extension Live Server pada VS Code.

4. Pastikan channel ThingSpeak dapat diakses dan memiliki data terbaru.

5. Dashboard akan mengambil data secara otomatis.

Dashboard melakukan update setiap:

```text
20 detik
```

melalui:

```javascript
setInterval(updateDashboard, 20000);
```

## 🔐 Keamanan API

Project menggunakan **Read API Key** ThingSpeak untuk mengambil data.

Jangan membagikan **Write API Key** ThingSpeak pada repository publik.

Untuk project production, API key sebaiknya tidak ditulis langsung pada source code frontend karena kode JavaScript dapat dilihat oleh pengguna.

## 📸 Dashboard

Dashboard menampilkan:

```text
🚗 Smart Parking Dashboard

┌─────────┬─────────┬─────────┬─────────┐
│ Slot 1  │ Slot 2  │ Slot 3  │ Slot 4  │
│ TERISI  │ KOSONG  │ TERISI  │ KOSONG  │
└─────────┴─────────┴─────────┴─────────┘

┌────────┬────────┬────────────┐
│ Kosong │ Terisi │ Occupancy  │
│   2    │   2    │    50%     │
└────────┴────────┴────────────┘

        ✅ SLOT TERSEDIA

        📈 Grafik Slot Kosong
```

## 🎯 Tujuan Project

Project ini dibuat sebagai implementasi konsep **Internet of Things (IoT)** dengan mengintegrasikan perangkat mikrokontroler, simulasi sensor, platform cloud IoT, API, dan web dashboard.

Project menunjukkan bagaimana data dari perangkat IoT dapat dikirim ke cloud dan kemudian divisualisasikan dalam bentuk dashboard web.

## 🚀 Pengembangan Selanjutnya

Beberapa fitur yang dapat dikembangkan:

* [ ] Menambahkan sensor ultrasonik untuk setiap slot
* [ ] Menambahkan indikator LED pada setiap slot
* [ ] Menambahkan buzzer ketika parkir penuh
* [ ] Menambahkan jumlah kendaraan secara real-time
* [ ] Menambahkan timestamp setiap perubahan slot
* [ ] Menambahkan grafik occupancy
* [ ] Menambahkan sistem reservasi slot
* [ ] Menambahkan notifikasi ketika parkir penuh
* [ ] Membuat dashboard lebih responsif untuk mobile
* [ ] Deploy dashboard ke Vercel
* [ ] Menggunakan backend untuk meningkatkan keamanan API

## 👩‍💻 Author

**Elis Safika**

Informatics Student | Fullstack / Web Developer

Project: **Smart Parking System**

---

⭐ Jika project ini bermanfaat, jangan lupa memberikan star pada repository.
