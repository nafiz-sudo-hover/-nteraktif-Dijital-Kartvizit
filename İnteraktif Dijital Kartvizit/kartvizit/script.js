// Fonksiyonu tanımlıyoruz (2. hatayı çözer)
function mesajGonder() {
    alert("Merhaba! Ben bir bilişim öğrencisiyim.");
}

// Butonu seçiyoruz (1. hatayı çözer)
const buton = document.getElementById("temaButonu");

if(buton) { // Buton varsa çalıştır (Güvenlik önlemi)
    buton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        console.log("Tema değişti!");
    });
}
