class Email {
  kirim(penerima, pesan) {
    console.log(`[Email] Ke ${penerima}@mail.com: ${pesan}`);
  }
}

class SMS {
  kirim(penerima, pesan) {
    const pesanTerpotong = pesan.length > 20 ? pesan.slice(0, 20) + "..." : pesan;
    console.log(`[SMS] Ke ${penerima}: ${pesanTerpotong}`);
  }
}

class Push {
  kirim(penerima, pesan) {
    console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
  }
}

class NotifikasiFactory {
  buat(jenis) {
    const tipe = jenis.toLowerCase().trim();
    if (tipe === "email") {
      return new Email();
    } else if (tipe === "sms") {
      return new SMS();
    } else if (tipe === "push") {
      return new Push();
    } else {
      throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
    }
  }
}

const factory = new NotifikasiFactory();
["email", " SMS ", "Push"].forEach((j) =>
  factory.buat(j).kirim("andi", "Tagihan Anda jatuh tempo besok")
);

try {
  factory.buat("fax");
} catch (e) {
  console.log("Error:", e.message);
}
console.log(factory.buat("EMAIL") instanceof Email);