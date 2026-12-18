const zdj = document.getElementById("gal");
listaZdjec = [
    "foto/amazonia.jpg",
    "foto/gora.jpg",
    "foto/jaskinia.JPG",
    "foto/komodo.jpg",
    "foto/wietnam_zatoka.jpg",
    "foto/wodospady-iguazu.jpg",
    "foto/wulkaniczna-wyspa-czedzu.jpg",
]
listaAlt = [
    "Amazonia",
    "Góra Stołowa (RPA)",
    "Rzeka Podziemna Puerto Princesa",
    "Komodo",
    "Zatoka Ha Long",
    "Wodospady Iguazu",
    "Wyspa Czedżu",
]
let index = 0
setInterval(() => {
    zdj.src = listaZdjec[index]
    zdj.alt = listaAlt[index]
    index++;
    if (index >= listaZdjec.length ) {
        index = 0;
    }
}, 2000);
