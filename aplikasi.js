let apa = document.getElementById("ahli");
let seting = document.getElementById("stg");
let s = document.getElementById("s");
let darmode = document.getElementById("darkcss");
let gmbr = document.createElement("img");
seting.appendChild(gmbr);

function terang() {
  darmode.href = "light.css";
  gmbr.src = "img/hitam.svg";
  localStorage.setItem("dark", "on");
  btn.classList.remove("onclck");
  btn.classList.add("btn");
  gsr.classList.remove("yg");
  gsr.classList.add("yggeser");
}

function gelap() {
  darmode.href = "dark.css";
  gmbr.src = "img/putih.svg";
  localStorage.removeItem("dark");
  gsr.classList.remove("yggeser");
  gsr.classList.add("yg");
  btn.classList.remove("btn");
  btn.classList.add("onclck");
}

let set = document.createElement("div");
set.className = "set";
let dobel = document.createElement("div");
dobel.className = "uhuk";
let md = document.createElement("div");
md.className = "wadahmode";
let bhs = document.createElement("div");
bhs.className = "wadahmode";
let ket = document.createElement("p");
// ket.textContent = "Mode Gelap:";
let btn = document.createElement("button");
btn.className = "btn";
let gsr = document.createElement("div");
gsr.className = "yggeser";
let arti = document.createElement("p");
// arti.textContent = "Bahasa:";
let plh = document.createElement("select");
let ind = document.createElement("option");
ind.value = "ind";
ind.textContent = "Indonesia";
let en = document.createElement("option");
en.value = "en";
en.textContent = "English";
// settings
seting.addEventListener("click", function () {
  let iss = s.classList.contains("s");
  plh.appendChild(ind);
  plh.appendChild(en);
  bhs.appendChild(arti);
  bhs.appendChild(plh);
  // bhs.appendChild(plh);
  btn.appendChild(gsr);
  md.appendChild(ket);
  md.appendChild(btn);
  set.appendChild(md);
  set.appendChild(bhs);
  s.appendChild(dobel);
  s.appendChild(set);
  btn.addEventListener("click", function () {
    if (localStorage.getItem("dark")) {
      gelap();
    } else {
      terang();
    }
  });
  if (iss) {
    set.classList.remove("set");
    set.classList.add("mundur");
    dobel.classList.remove("uhuk");
    dobel.classList.add("uhmundur");
    setTimeout(() => {
      s.classList.remove("s");
    }, 300);
  } else {
    dobel.classList.add("uhuk");
    dobel.classList.remove("uhmundur");
    set.classList.add("set");
    set.classList.remove("mundur");
    s.classList.add("s");
  }
});

function penentuMode() {
  if (localStorage.getItem("dark")) {
    terang();
  } else {
    gelap();
  }
}

penentuMode();

// skill
function bahasaid() {
  ket.textContent = "Mode Gelap:";
  arti.textContent = "Bahasa:";
  let aku = document.getElementById("aku");
  let sayang = document.getElementById("sayang");
  let ummi = document.getElementById("ummi");
  let abi = document.getElementById("abi");

  aku.textContent = "Saya";
  sayang.textContent = "Keahlian";
  ummi.textContent = "Proyek";
  abi.textContent = "Kontak";

  let juga = document.getElementById("juga");
  let rajin = document.getElementById("rajin");
  let ibadah = document.getElementById("ibadah");
  let doa = document.getElementById("doa");
  let sholat = document.getElementById("sholat");

  juga.innerHTML = 'Saya <span id="sangat"></span>';
  let sangat = document.getElementById("sangat");
  sangat.textContent = "Ubaidillah Syifa Ahmad";

  rajin.textContent = "Pelajar SMA IT HSI";
  ibadah.textContent =
    "Halo! Saya Ubaidillah Syifa Ahmad, seorang siswa SMA yang bersemangat dalam memecahkan masalah melalui kode. Selamat datang di ruang digital saya!";
  doa.textContent = "Lihat Proyek";
  sholat.textContent = "Tentang Saya";

  let sedekah = document.getElementById("sedekah");
  let berbakti = document.getElementById("berbakti");
  let dzikir = document.getElementById("dzikir");
  let qonaah = document.getElementById("qonaah");

  sedekah.textContent = "Tentang Saya";
  berbakti.textContent =
    "Saya Ubaidillah Syifa Ahmad, seorang siswa di SMA IT HSI IDN yang memiliki passion besar dalam dunia teknologi, khususnya desain grafis. Bakat dan kreativitas saya tercermin dalam berbagai karya yang menggabungkan estetika dan fungsi.";
  dzikir.textContent =
    "Portofolio ini adalah ruang untuk menampilkan hasil eksplorasi saya dalam desain, mulai dari proyek sekolah hingga karya pribadi. Selamat menikmati!";
  qonaah.textContent = "Keahlian";

  let skil = [
    {
      img: "img/html.svg",
      p: "HTML Secara sederhana, HTML digunakan untuk mengatur struktur yang ditampilkan di browser internet.",
    },
    {
      img: "img/css.svg",
      p: "CSS adalah bahasa yang digunakan untuk menentukan tampilan dan format elemen-elemen pada halaman web.",
    },
    {
      img: "img/js.svg",
      p: "JavaScrip adalah bahasa pemrograman yang digunakan untuk membuat halaman web menjadi interaktif dan dinamis ",
    },
  ];
  let h = document.createElement("h2");
  h.textContent = "Keahlian Saya";
  let bungkus = document.createElement("div");
  bungkus.className = "keahlian";
  apa.appendChild(h);
  apa.appendChild(bungkus);
  for (i = 0; i < skil.length; i++) {
    let myskil = skil[i];

    let div = document.createElement("div");
    div.className = "card";

    let img = document.createElement("img");
    img.src = myskil.img;
    img.className = "dijs";

    let p = document.createElement("p");
    p.textContent = myskil.p;
    p.className = "pc";

    div.appendChild(img);
    div.appendChild(p);
    bungkus.appendChild(div);
  }

  // project1
  let prjk = [
    {
      title: "Simulasi Lampu Lalu Lintas ",
      description:
        "Simulasi lampu lalulintas adalah sebuah karya cipta yang mensimulasiakn cara kerja lampu lalu litas yang bisa manual dan otmatis.",
      image: "img/trafic.gif",
      tags: ["html", "css", "javaScript"],
      link: "https://github.com/syi-ahmad/TrafficLights.git",
      coba: "lampu/index.html",
    },
    {
      title: "Kalkulator Zakat Emas",
      description:
        "Kalkulator zakat emas adalah kalkulator yang mengitung zakat emas dan mendeteksi apakah sudah mencapai nishob atau belum. ",
      image: "img/zakat.gif",
      tags: ["html", "css", "javaScript", "local storage"],
      link: "https://github.com/syi-ahmad/zakatEmas.git",
      coba: "zakat/index.html",
    },
    {
      title: "Kalkulator JavaScript",
      description:
        "Kalkulator javaScript adalah salah satu cotoh sederhana bagaimana cara pengaplikasian javaScrip dalam kehidupan sehari hari.",
      image: "img/calculator.gif",
      tags: ["html", "css", "javaScript"],
      link: "https://github.com/syi-ahmad/Calculator.git",
      coba: "calculator/index.html",
    },
  ];
  let proyek = document.getElementById("proyek");
  let judul = document.createElement("h2");
  judul.textContent = "Peroyek Saya";
  let container = document.createElement("div");
  container.className = "cards";
  proyek.appendChild(judul);
  for (let i = 0; i < prjk.length; i++) {
    let project = prjk[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = project.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = project.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = project.description;

    let bksdiv = document.createElement("div");
    bksdiv.className = "bungkusdiv";

    let buatA = document.createElement("div");
    buatA.className = "buata";
    bksdiv.appendChild(buatA);

    let more = document.createElement("a");
    more.className = "sia";
    more.href = project.link;
    more.textContent = "Lihat Detail";
    buatA.appendChild(more);

    let cba = document.createElement("div");
    cba.className = "buata";
    bksdiv.appendChild(cba);

    let coba = document.createElement("a");
    coba.className = "sia";
    coba.href = project.coba;
    coba.textContent = "Gunakan";
    cba.appendChild(coba);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);

    let wadahTag = document.createElement("div");
    wadahTag.className = "wadahtag";
    for (let j = 0; j < prjk[i].tags.length; j++) {
      let sumberMasalah = prjk[i].tags[j];
      let tag = document.createElement("h6");
      tag.className = "tag";
      tag.textContent = sumberMasalah;

      wadahTag.appendChild(tag);
      teks.appendChild(wadahTag);
      teks.appendChild(bksdiv);
      container.appendChild(card);
      proyek.appendChild(container);
    }
  }

  // skill2
  let prjkdua = [
    {
      title: "Short Movie",
      description:
        "Short Movie berbahasa Inggris adalah salah satu contoh projek bahasa Inggris yang bertujuan melatih bahasa Inggris.",
      image: "img/movie.gif",
      link: "https://youtu.be/7URk-_WlCyA",
    },
    {
      title: "Portfolio Canva",
      description:
        "Portfolio Canva adalah portfolio pertama yang saya buat, dibuat menggunkan Canva dan dipublish menggunakan domain dari Canva.",
      image: "img/prtflo.gif",
      link: "https://ubaidillah08.my.canva.site/portfolio",
    },
  ];
  let containerdua = document.createElement("div");
  containerdua.className = "ctn";
  for (i = 0; i < prjkdua.length; i++) {
    let py = prjkdua[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "Lihat Detail";
    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containerdua.appendChild(card);
    proyek.appendChild(containerdua);
  }

  let prjcttiga = [
    {
      title: "Poster Noun",
      description:
        "Poster Noun merupakan poster pembelajaran yang dibuat untuk menjelaskan pengertian dan jenis-jenis kata benda dalam bahasa Inggris.",
      image: "img/noun.gif",
      link: "https://drive.google.com/drive/folders/1HM8DSy2tq-tIGqXHvetudRqj76ubitI5?usp=drive_link",
    },
    {
      title: "Peraktek Speaking",
      description:
        "Praktik Speaking merupakan latihan berbicara dalam bahasa Inggris yang dilakukan untuk melatih kefasihan, pengucapan, dan kepercayaan diri.",
      image: "img/speaking.gif",
      link: "https://drive.google.com/drive/folders/1We4zpGGqub017RfYJrrcWegWPveM0cvz?usp=drive_link",
    },
  ];
  let containertiga = document.createElement("div");
  containertiga.className = "ctn";
  for (i = 0; i < prjcttiga.length; i++) {
    let py = prjcttiga[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "Lihat Detail";
    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containertiga.appendChild(card);
    proyek.appendChild(containertiga);
  }

  let projectempat = [
    {
      title: "Poster I'rab",
      description:
        "Poster I‘rāb Al-Qur’an adalah poster edukatif yang saya buat menggunakan Canva sebagai media pembelajaran analisis i‘rāb ayat Al-Qur’an.",
      image: "img/irab.gif",
      link: "https://drive.google.com/drive/folders/1DcGSgQkNhUa6ymK-MDxHM4IS6WPQbUEc?usp=drive_link",
    },
    {
      title: "Peraktek I'rab",
      description:
        "Praktik I‘rāb merupakan latihan analisis tata bahasa ayat Al-Qur’an, saya kerjakan sebagai bagian dari pembelajaran, tujuan melatih pemahaman struktur i‘rāb.",
      image: "img/iperaktek.gif",
      link: "https://drive.google.com/drive/folders/1K4nz9aI9gnuH6Am-p9SUswp5koP1eWWd?usp=drive_link",
    },
  ];
  let containerempat = document.createElement("div");
  containerempat.className = "ctn";
  for (i = 0; i < projectempat.length; i++) {
    let py = projectempat[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "Lihat Detail";
    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containerempat.appendChild(card);
    proyek.appendChild(containerempat);
  }

  // kontak
  let kontak = [
    {
      h: "Hubungi Saya",
      hk: "Mari Terhubung",
      p: "Saya terbuka untuk menerima diskusi, saran dan keritik jadi jika anda ada masukan maka Jangan ragu untuk menghubungi saya.",
      lh: "lokasi",
      limg: "img/map.svg",
      lp: "Purwokero, Indonesia",
      eh: "Email",
      eimg: "img/amplop.svg",
      ep: "@ubedammad.gmail.com",
      sh: "Sosmed",
      sp: "+62 896 4998 2681",
      simg: "img/hp.svg",
    },
  ];
  let ftr = document.getElementById("kontak");
  for (k = 0; k < kontak.length; k++) {
    let kntk = kontak[k];

    let hj = document.createElement("h2");
    hj.className = "hj";
    hj.textContent = kntk.h;
    ftr.appendChild(hj);

    let bunksbio = document.createElement("div");
    bunksbio.className = "bio";

    let sj = document.createElement("h3");
    sj.className = "subjudul";
    sj.textContent = kntk.hk;
    bunksbio.appendChild(sj);

    let pargraf = document.createElement("p");
    pargraf.className = "ktkp";
    pargraf.textContent = kntk.p;
    bunksbio.appendChild(pargraf);

    // 1
    let data = document.createElement("div");
    data.className = "bksmp";
    let bks = document.createElement("div");
    let map = document.createElement("h4");
    map.className = "subjudul";
    map.textContent = kntk.lh;
    let parmap = document.createElement("p");
    parmap.className = "p-me";
    parmap.textContent = kntk.lp;
    bunksbio.appendChild(parmap);
    bks.appendChild(map);
    bks.appendChild(parmap);
    let gmbrmp = document.createElement("img");
    gmbrmp.className = "gmbrmp";
    gmbrmp.src = kntk.limg;
    bunksbio.appendChild(data);
    data.appendChild(gmbrmp);
    data.appendChild(bks);

    // 2
    let bksimgm = document.createElement("div");
    bksimgm.className = "bksmp";
    let bksem = document.createElement("div");
    let email = document.createElement("h4");
    email.className = "subjudul";
    email.textContent = kntk.eh;
    let epar = document.createElement("p");
    epar.className = "p-me";
    epar.textContent = kntk.ep;
    bunksbio.appendChild(epar);
    bksem.appendChild(email);
    bksem.appendChild(epar);
    let gambre = document.createElement("img");
    gambre.className = "gmbrmp";
    gambre.src = kntk.eimg;
    bunksbio.appendChild(bksimgm);
    bksimgm.appendChild(gambre);
    bksimgm.appendChild(bksem);

    // 3
    let bkshp = document.createElement("div");
    bkshp.className = "bksmp";
    let bksctk = document.createElement("div");
    let hp = document.createElement("h4");
    hp.className = "subjudul";
    hp.textContent = kntk.sh;
    let x = document.createElement("p");
    x.className = "p-me";
    x.textContent = kntk.sp;
    bksctk.appendChild(hp);
    bksctk.appendChild(x);
    let ghp = document.createElement("img");
    ghp.className = "gmbrmp";
    ghp.src = kntk.simg;
    bunksbio.appendChild(bkshp);
    bkshp.appendChild(ghp);
    bkshp.appendChild(bksctk);

    // ==============

    let bksi = document.createElement("div");
    bksi.className = "bksi";

    let form = document.createElement("form");
    form.action = "https://formspree.io/f/mvgjznle";
    form.method = "POST";
    form.className = "bksi";

    let iptnama = document.createElement("input");
    iptnama.type = "text";
    iptnama.name = "name";
    iptnama.placeholder = "Nama Anda";
    iptnama.className = "iptn";
    form.appendChild(iptnama);

    let iptema = document.createElement("input");
    iptema.type = "email";
    iptema.name = "email";
    iptema.placeholder = "Email Anda";
    iptema.className = "ipte";
    form.appendChild(iptema);

    let buatpar = document.createElement("input");
    buatpar.name = "message";
    buatpar.placeholder = "Tulis pesan";
    buatpar.className = "iptp";
    form.appendChild(buatpar);

    let submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "submit";
    submit.textContent = "Kirim";
    form.appendChild(submit);

    submit.addEventListener("click", function () {
      setTimeout(() => {
        iptnama.value = "";
        iptema.value = "";
        buatpar.value = "";
      }, 1000);
    });

    let isikaki = document.createElement("div");
    isikaki.className = "isikaki";
    isikaki.appendChild(bunksbio);
    isikaki.appendChild(form);

    ftr.appendChild(isikaki);
  }
}

function bahasaen() {
  ket.textContent = "Dark Mode:";
  arti.textContent = "Language:";
  let aku = document.getElementById("aku");
  let sayang = document.getElementById("sayang");
  let ummi = document.getElementById("ummi");
  let abi = document.getElementById("abi");
  aku.textContent = "About Me";
  sayang.textContent = "Skills";
  ummi.textContent = "Projects";
  abi.textContent = "Contact";

  let juga = document.getElementById("juga");
  let rajin = document.getElementById("rajin");
  let ibadah = document.getElementById("ibadah");
  let doa = document.getElementById("doa");
  let sholat = document.getElementById("sholat");
  juga.innerHTML = 'I am <span id="sangat"></span>';
  let sangat = document.getElementById("sangat");
  sangat.textContent = "Ubaidillah Syifa Ahmad";
  rajin.textContent = "HSI IT High School Student";
  ibadah.textContent =
    "Hello! I’m Ubaidillah Syifa Ahmad, a high school student passionate about solving problems through code. Welcome to my digital space!";
  doa.textContent = "View Projects";
  sholat.textContent = "About Me";

  let sedekah = document.getElementById("sedekah");
  let berbakti = document.getElementById("berbakti");
  let dzikir = document.getElementById("dzikir");
  let qonaah = document.getElementById("qonaah");
  sedekah.textContent = "About Me";
  berbakti.textContent =
    "I am Ubaidillah Syifa Ahmad, a student at SMA IT HSI IDN with a strong passion for technology, especially graphic design. My talent and creativity are reflected in various works that combine aesthetics and functionality.";
  dzikir.textContent =
    "This portfolio is a space to showcase the results of my exploration in design, from school projects to personal creations. Enjoy!";
  qonaah.textContent = "Skills";

  let skil = [
    {
      img: "img/html.svg",
      p: "HTML is used to structure the content displayed on a web browser.",
    },
    {
      img: "img/css.svg",
      p: "CSS is the language used to style and format elements on a web page.",
    },
    {
      img: "img/js.svg",
      p: "JavaScript is a programming language that makes web pages interactive and dynamic.",
    },
  ];
  let h = document.createElement("h2");
  h.textContent = "My Skills";
  let bungkus = document.createElement("div");
  bungkus.className = "keahlian";
  apa.appendChild(h);
  apa.appendChild(bungkus);
  for (i = 0; i < skil.length; i++) {
    let myskil = skil[i];

    let div = document.createElement("div");
    div.className = "card";

    let img = document.createElement("img");
    img.src = myskil.img;
    img.className = "dijs";

    let p = document.createElement("p");
    p.textContent = myskil.p;
    p.className = "pc";

    div.appendChild(img);
    div.appendChild(p);
    bungkus.appendChild(div);
  }

  // project1
  let prjk = [
    {
      title: "Traffic Light Simulation",
      description:
        "A project that simulates how traffic lights work, both manually and automatically.",
      image: "img/trafic.gif",
      tags: ["html", "css", "javaScript"],
      link: "https://github.com/syi-ahmad/TrafficLights.git",
      coba: "lampu/index.html",
    },
    {
      title: "Gold Zakat Calculator",
      description:
        "A calculator used to determine gold zakat and detect whether it has reached the nisab value.",
      image: "img/zakat.gif",
      tags: ["html", "css", "javaScript", "local storage"],
      link: "https://github.com/syi-ahmad/zakatEmas.git",
      coba: "zakat/index.html",
    },
    {
      title: "JavaScript Calculator",
      description:
        "A simple example of how JavaScript can be applied in everyday life.",
      image: "img/calculator.gif",
      tags: ["html", "css", "javaScript"],
      link: "https://github.com/syi-ahmad/Calculator.git",
      coba: "calculator/index.html",
    },
  ];
  let proyek = document.getElementById("proyek");
  let judul = document.createElement("h2");
  judul.textContent = "My Projects";
  let container = document.createElement("div");
  container.className = "cards";
  proyek.appendChild(judul);
  for (let i = 0; i < prjk.length; i++) {
    let project = prjk[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = project.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = project.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = project.description;

    let bksdiv = document.createElement("div");
    bksdiv.className = "bungkusdiv";

    let buatA = document.createElement("div");
    buatA.className = "buata";
    bksdiv.appendChild(buatA);

    let more = document.createElement("a");
    more.className = "sia";
    more.href = project.link;
    more.textContent = "See Details";
    buatA.appendChild(more);

    let cba = document.createElement("div");
    cba.className = "buata";
    bksdiv.appendChild(cba);

    let coba = document.createElement("a");
    coba.className = "sia";
    coba.href = project.coba;
    coba.textContent = "Try";
    cba.appendChild(coba);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);

    let wadahTag = document.createElement("div");
    wadahTag.className = "wadahtag";
    for (let j = 0; j < prjk[i].tags.length; j++) {
      let sumberMasalah = prjk[i].tags[j];
      let tag = document.createElement("h6");
      tag.className = "tag";
      tag.textContent = sumberMasalah;

      wadahTag.appendChild(tag);
      teks.appendChild(wadahTag);
      teks.appendChild(bksdiv);
      container.appendChild(card);
      proyek.appendChild(container);
    }
  }

  // skill2
  let prjkdua = [
    {
      title: "Short Movie",
      description:
        "An English short movie project created to practice English skills.",
      image: "img/movie.gif",
      link: "https://youtu.be/7URk-_WlCyA",
    },
    {
      title: "Canva Portfolio",
      description:
        "My first portfolio created using Canva and published using a Canva domain.",
      image: "img/prtflo.gif",
      link: "https://ubaidillah08.my.canva.site/portfolio",
    },
  ];
  let containerdua = document.createElement("div");
  containerdua.className = "ctn";
  for (i = 0; i < prjkdua.length; i++) {
    let py = prjkdua[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "See Details";
    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containerdua.appendChild(card);
    proyek.appendChild(containerdua);
  }

  let prjcttiga = [
    {
      title: "Noun Poster",
      description:
        "The Noun Poster is a learning poster created to explain the definition and types of nouns in the English language.",
      image: "img/noun.gif",
      link: "https://drive.google.com/drive/folders/1HM8DSy2tq-tIGqXHvetudRqj76ubitI5?usp=drive_link",
    },
    {
      title: "Speaking Practice",
      description:
        "Speaking Practice is an English speaking exercise designed to improve fluency, pronunciation, and self-confidence.",
      image: "img/speaking.gif",
      link: "https://drive.google.com/drive/folders/1We4zpGGqub017RfYJrrcWegWPveM0cvz?usp=drive_link",
    },
  ];

  let containertiga = document.createElement("div");
  containertiga.className = "ctn";

  for (i = 0; i < prjcttiga.length; i++) {
    let py = prjcttiga[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "View Details";

    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containertiga.appendChild(card);
    proyek.appendChild(containertiga);
  }

  let projectempat = [
    {
      title: "I'rab Poster",
      description:
        "The I‘rāb Al-Qur’an Poster is an educational poster created using Canva as a learning medium for analyzing the grammatical structure (i‘rāb) of Qur’anic verses.",
      image: "img/irab.gif",
      link: "https://drive.google.com/drive/folders/1DcGSgQkNhUa6ymK-MDxHM4IS6WPQbUEc?usp=drive_link",
    },
    {
      title: "I'rab Practice",
      description:
        "I‘rāb Practice is an exercise in analyzing the grammatical structure of Qur’anic verses, created as part of the learning process to improve understanding of i‘rāb structure.",
      image: "img/iperaktek.gif",
      link: "https://drive.google.com/drive/folders/1K4nz9aI9gnuH6Am-p9SUswp5koP1eWWd?usp=drive_link",
    },
  ];

  let containerempat = document.createElement("div");
  containerempat.className = "ctn";

  for (i = 0; i < projectempat.length; i++) {
    let py = projectempat[i];

    let card = document.createElement("div");
    card.className = "kartu";

    let teks = document.createElement("div");
    teks.className = "wadah";

    let title = document.createElement("h3");
    title.className = "hpry";
    title.textContent = py.title;

    let image = document.createElement("img");
    image.className = "img-p";
    image.src = py.image;

    let description = document.createElement("p");
    description.className = "p-py";
    description.textContent = py.description;

    let buatA = document.createElement("div");
    buatA.className = "buata";

    let more = document.createElement("a");
    more.className = "sia";
    more.href = py.link;
    more.textContent = "View Details";

    buatA.appendChild(more);

    card.appendChild(image);
    card.appendChild(teks);
    teks.appendChild(title);
    teks.appendChild(description);
    teks.appendChild(buatA);
    containerempat.appendChild(card);
    proyek.appendChild(containerempat);
  }

  // kontak
  let kontak = [
    {
      h: "Contact Me",
      hk: "Let's Connect",
      p: "I'm open to discussion, suggestions, and feedback. Feel free to reach out if you have any input.",
      lh: "Location",
      limg: "img/map.svg",
      lp: "Purwokerto, Indonesia",
      eh: "Email",
      eimg: "img/amplop.svg",
      ep: "@ubedammad.gmail.com",
      sh: "Phone",
      sp: "+62 896 4998 2681",
      simg: "img/hp.svg",
    },
  ];
  let ftr = document.getElementById("kontak");
  for (k = 0; k < kontak.length; k++) {
    let kntk = kontak[k];

    let hj = document.createElement("h2");
    hj.className = "hj";
    hj.textContent = kntk.h;
    ftr.appendChild(hj);

    let bunksbio = document.createElement("div");
    bunksbio.className = "bio";

    let sj = document.createElement("h3");
    sj.className = "subjudul";
    sj.textContent = kntk.hk;
    bunksbio.appendChild(sj);

    let pargraf = document.createElement("p");
    pargraf.className = "ktkp";
    pargraf.textContent = kntk.p;
    bunksbio.appendChild(pargraf);

    // 1
    let data = document.createElement("div");
    data.className = "bksmp";
    let bks = document.createElement("div");
    let map = document.createElement("h4");
    map.className = "subjudul";
    map.textContent = kntk.lh;
    let parmap = document.createElement("p");
    parmap.className = "p-me";
    parmap.textContent = kntk.lp;
    bunksbio.appendChild(parmap);
    bks.appendChild(map);
    bks.appendChild(parmap);
    let gmbrmp = document.createElement("img");
    gmbrmp.className = "gmbrmp";
    gmbrmp.src = kntk.limg;
    bunksbio.appendChild(data);
    data.appendChild(gmbrmp);
    data.appendChild(bks);

    // 2
    let bksimgm = document.createElement("div");
    bksimgm.className = "bksmp";
    let bksem = document.createElement("div");
    let email = document.createElement("h4");
    email.className = "subjudul";
    email.textContent = kntk.eh;
    let epar = document.createElement("p");
    epar.className = "p-me";
    epar.textContent = kntk.ep;
    bunksbio.appendChild(epar);
    bksem.appendChild(email);
    bksem.appendChild(epar);
    let gambre = document.createElement("img");
    gambre.className = "gmbrmp";
    gambre.src = kntk.eimg;
    bunksbio.appendChild(bksimgm);
    bksimgm.appendChild(gambre);
    bksimgm.appendChild(bksem);

    // 3
    let bkshp = document.createElement("div");
    bkshp.className = "bksmp";
    let bksctk = document.createElement("div");
    let hp = document.createElement("h4");
    hp.className = "subjudul";
    hp.textContent = kntk.sh;
    let x = document.createElement("p");
    x.className = "p-me";
    x.textContent = kntk.sp;
    bksctk.appendChild(hp);
    bksctk.appendChild(x);
    let ghp = document.createElement("img");
    ghp.className = "gmbrmp";
    ghp.src = kntk.simg;
    bunksbio.appendChild(bkshp);
    bkshp.appendChild(ghp);
    bkshp.appendChild(bksctk);

    // Form
    let bksi = document.createElement("div");
    bksi.className = "bksi";

    let form = document.createElement("form");
    form.action = "https://formspree.io/f/mvgjznle";
    form.method = "POST";
    form.className = "bksi";

    let iptnama = document.createElement("input");
    iptnama.type = "text";
    iptnama.name = "name";
    iptnama.placeholder = "Your Name";
    iptnama.className = "iptn";
    form.appendChild(iptnama);

    let iptema = document.createElement("input");
    iptema.type = "email";
    iptema.name = "email";
    iptema.placeholder = "Your Email";
    iptema.className = "ipte";
    form.appendChild(iptema);

    let buatpar = document.createElement("input");
    buatpar.name = "message";
    buatpar.placeholder = "Write a message";
    buatpar.className = "iptp";
    form.appendChild(buatpar);

    let submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "submit";
    submit.textContent = "Send";
    form.appendChild(submit);

    submit.addEventListener("click", function () {
      setTimeout(() => {
        iptnama.value = "";
        iptema.value = "";
        buatpar.value = "";
      }, 1000);
    });

    let isikaki = document.createElement("div");
    isikaki.className = "isikaki";
    isikaki.appendChild(bunksbio);
    isikaki.appendChild(form);

    ftr.appendChild(isikaki);
  }
}

bahasaid();

function clearAll() {
  apa.innerHTML = "";
  proyek.innerHTML = "";
  kontak.innerHTML = "";
}

plh.addEventListener("change", function () {
  let a = plh.value;
  clearAll();
  if (a === "ind") {
    bahasaid();
  } else {
    bahasaen();
  }
});
