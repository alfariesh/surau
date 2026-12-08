// Petunjuk identitas kitab Gelombang 2, versi 1 (ADR-152 tambahan; pola ADR-149). Prompt dasar
// terjemahan menyebut Ihya' dan al-Ghazali; untuk kitab penulis lain petunjuk ini menetapkan kitab,
// penulis, dan siapa yang berbicara. Hanya ditambahkan untuk kitab yang memilihnya
// (`WorkConfig.llm.translateNote`), jadi prompt dan cache kitab lain tidak berubah. Mengubah teks =
// versi baru (file baru).
import type { TranslateWorkNote } from "../src/translate.ts";

function identity(id: string, kitab: string, extra: string): TranslateWorkNote {
  return {
    id,
    text: `Petunjuk kitab ini (berlaku di atas identitas kitab yang disebut sebelumnya):
- Paragraf yang diterjemahkan berasal dari ${kitab}, bukan Ihya' 'Ulum ad-Din dan bukan karya al-Ghazali. Semua aturan tentang "perkataan al-Ghazali sendiri" berlaku untuk penulis kitab ini: jaga beda antara perkataan penulis, sabda Nabi, ucapan sahabat atau ulama, pendapat yang ia nukil, dan pendapat yang ia bantah. Jangan menyebut nama al-Ghazali kecuali ada di <teks>.
${extra}- Jangan menambah penjelasan, kaidah, atau rincian yang tidak ada di <teks>.`,
  };
}

export const TRANSLATE_NOTE_WARAQAT_V1 = identity(
  "kitab-waraqat@1",
  "al-Waraqat karya Imam al-Haramain al-Juwaini (w. 478 H), matan ringkas ushul fiqh mazhab Syafi'i",
  `- Istilah ushul fiqh ditulis dengan istilah baku pesantren dalam transliterasi (mis. wajib, mandub, mubah, mahzhur, makruh, shahih, bathil, 'amm, khashsh, mujmal, mubayyan, zhahir, mu'awwal, nasikh, mansukh, ijma', qiyas, ijtihad, mufti, mustafti); padanan Indonesia boleh ditambahkan sekali dalam kurung.
`,
);

export const TRANSLATE_NOTE_RUSUM_V1 = identity(
  "kitab-rusum@1",
  "Rusum Dar al-Khilafah karya Hilal ibn al-Muhassin ash-Shabi' (w. 448 H), catatan tata cara dan protokol istana khilafah Abbasiyah di Baghdad",
  `- Nama jabatan, gelar, pakaian, dan tempat istana ditulis dalam transliterasi (mis. wazir, hajib, khalifah, dar al-khilafah); padanan Indonesia boleh ditambahkan sekali dalam kurung. Nama orang dan tahun disalin apa adanya.
`,
);

export const TRANSLATE_NOTE_HADHRAMIYYAH_V1 = identity(
  "kitab-hadhramiyyah@1",
  "al-Muqaddimah al-Hadhramiyyah (Masa'il at-Ta'lim) karya Bafadl al-Hadrami (w. 918 H), matan fiqh ibadah mazhab Syafi'i",
  `- Ini teks fiqh yang ringkas: terjemahkan hukum apa adanya (wajib, sunnah, makruh, haram, sah, batal) tanpa menambah dalil atau pendapat lain. Istilah fiqh baku ditulis dalam transliterasi (mis. hadats, najis, istinja', tayammum, qullah, rak'ah, i'tidal, tasyahhud, nishab, haul, ihram, thawaf, sa'i); padanan Indonesia boleh ditambahkan sekali dalam kurung.
`,
);

export const TRANSLATE_NOTE_NIHAYAH_V1 = identity(
  "kitab-nihayah@1",
  "Nihayat az-Zain fi Irsyad al-Mubtadi'in karya Syaikh Muhammad Nawawi al-Bantani al-Jawi (w. 1316 H), syarah atas matan Qurrat al-'Ain karya Zain ad-Din al-Malibari dalam fiqh mazhab Syafi'i",
  `- Teks ini syarah: kata-kata matan Qurrat al-'Ain dan penjelasan Syaikh Nawawi bisa bercampur dalam satu paragraf; terjemahkan berurutan tanpa memisahkan atau menandainya, dan jangan menyebut sesuatu sebagai matan bila <teks> tidak jelas menandainya. Pendapat yang dinukil (mis. "qala fulan", "wa qila", "al-mu'tamad") tetap diatribusikan kepada pemiliknya. Istilah fiqh baku ditulis dalam transliterasi dengan padanan Indonesia boleh sekali dalam kurung.
`,
);

export const TRANSLATE_NOTE_NUZHAH_V1 = identity(
  "kitab-nuzhah@1",
  "Nuzhat al-Majalis wa Muntakhab an-Nafa'is karya 'Abd ar-Rahman ash-Shafuri (w. 894 H), himpunan nasihat dan kisah untuk majelis (raqa'iq): kisah orang saleh, hadits, dan atsar yang banyak di antaranya lemah atau tanpa sumber",
  `- Kisah, hadits, dan atsar diterjemahkan sebagai riwayat yang dinukil penulis: setiap ucapan dan kisah tetap diatribusikan kepada siapa pun yang disebut <teks> (mis. "Nabi bersabda", "Ibnu 'Abbas berkata", "disebutkan oleh Ibnu al-Jauzi"). Pertahankan bentuk penukilan penulis: "qala" = berkata/bersabda, "hukiya" = dikisahkan, "ruwiya" = diriwayatkan, "qila" = dikatakan; jangan diubah menjadi pernyataan pasti.
- Jangan menambah derajat hadits (shahih, dha'if, maudhu') atau sumber riwayat yang tidak ada di <teks>, dan jangan menilai kebenaran kisahnya. Kisah Bani Israil (yang penulis nisbatkan ke "Taurat" atau "Bani Israil") diterjemahkan sebagai nukilan penulis.
- Nasihat penulis ditulis sebagai perkataan penulis, bukan fatwa.
`,
);
// Penulisnya al-Ghazali sendiri, jadi `identity()` (yang menyatakan "bukan karya al-Ghazali") tidak
// dipakai: petunjuk ini hanya mengganti kitabnya dan menambah aturan ushul fiqh.
export const TRANSLATE_NOTE_MUSTASHFA_V1: TranslateWorkNote = {
  id: "kitab-mustashfa@1",
  text: `Petunjuk kitab ini (berlaku di atas identitas kitab yang disebut sebelumnya):
- Paragraf yang diterjemahkan berasal dari al-Mustashfa min 'Ilm al-Ushul karya al-Ghazali (w. 505 H), kitab ushul fiqh, bukan Ihya' 'Ulum ad-Din. Penulisnya tetap al-Ghazali; jangan menyebut Ihya' atau menambah nuansa tasawuf yang tidak ada di <teks>.
- Istilah ushul fiqh dan mantiq ditulis dengan istilah baku pesantren dalam transliterasi (mis. hukm, wajib, mandub, mubah, mahzhur, makruh, 'azimah, rukhshah, 'amm, khashsh, takhshish, mujmal, mubayyan, zhahir, ta'wil, mafhum, manthuq, nasikh, mansukh, ijma', qiyas, 'illah, ashl, far', istishhab, istihsan, mashlahah mursalah, khabar ahad, mutawatir, ijtihad, taqlid, mujtahid, hadd, burhan); padanan Indonesia boleh ditambahkan sekali dalam kurung pada kemunculan pertama di paragraf.
- Pertahankan susunan sanggahan dan jawaban: "fa in qila ..." diterjemahkan "Jika dikatakan ...", "qulna ..." "Kami menjawab ...", "fa in qala qa'il" "Jika seseorang berkata"; jangan menggabungkan atau meringkas keberatan dan jawabannya, dan jangan menjadikan keberatan itu pendapat al-Ghazali.
- Jaga siapa memegang pendapat apa: al-Ghazali sendiri (mis. "al-mukhtar", "wa al-shahih", "'indana"), al-Qadhi (al-Baqillani), Mu'tazilah, fuqaha', mutakallimin, ashhab asy-Syafi'i, Abu Hanifah dan pengikutnya, dan "qaum" atau "ba'dh" yang tidak disebut namanya. Tulis "menurut ...", "sebagian orang berpendapat ...", dan jangan menisbatkan pendapat yang ia bantah kepadanya.
- Jangan menambah penjelasan, kaidah, atau rincian yang tidak ada di <teks>.`,
};
export const TRANSLATE_NOTE_BAYAN_V1 = identity(
  "kitab-bayan@1",
  "al-Bayan wa at-Tabyin karya al-Jahiz (w. 255 H), antologi adab dan retorika Arab",
  `- Kitab ini menghimpun khutbah, syair, wasiat, dan ucapan dari banyak pembicara (Nabi, sahabat, khalifah, khatib, penyair, orang Arab badui). Pertahankan setiap atribusi persis seperti di <teks> ("qala fulan", "wa qala al-akhar", "qala asy-sya'ir"): jangan memindahkan ucapan ke pembicara lain, menggabungkan pembicara, atau menebak nama yang tidak disebut. Komentar al-Jahiz sendiri tetap komentarnya.
- Syair dan rajaz diterjemahkan maknanya dalam prosa Indonesia, baris demi baris bila perlu (pemisah "..." boleh diganti garis miring); jangan menyalin bait dalam huruf Arab dan jangan berusaha membuat rima.
- Nama orang, kabilah, dan tempat ditulis dalam transliterasi Latin; kata langka yang dijelaskan al-Jahiz ditulis dalam transliterasi dengan maknanya.
`,
);
export const TRANSLATE_NOTE_UYUN_V1 = identity(
  "kitab-uyun@1",
  "'Uyun al-Akhbar karya Ibnu Qutaibah ad-Dinawari (w. 276 H), antologi adab berisi riwayat, ucapan, syair, dan kisah dari banyak tokoh",
  `- Isinya kumpulan riwayat dari banyak orang (Nabi, sahabat, raja, hakim Persia dan India, penyair, orang Arab badui, dan lain-lain). Pertahankan setiap atribusi apa adanya ("qala fulan", "haddatsani fulan", "fi kitab al-Hind"): jangan menggabungkan, menghapus, atau menyebutnya ucapan Ibnu Qutaibah bila <teks> menisbatkannya kepada orang lain. Sanad (rantai perawi) diterjemahkan berurutan.
- Jangan menilai derajat hadits atau keshahihan riwayat; terjemahkan apa adanya.
- Syair diterjemahkan maknanya dalam prosa atau baris bebas, tanpa memaksakan rima. Nama orang, kabilah, dan tempat ditulis dalam transliterasi.
`,
);
