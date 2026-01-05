// mendaftarkan nilai variabel
const modalAlert = document.getElementById('modal-alert')
const tombolTutup = document.getElementById('tombol-tutup');

// membuat function
// dalam javascript, selain dapat memnaggil data ke html melalui eventHandler, juga dapat membuat function
function tampilkanModalAlert()
{
    // ini fungsi ketika moidal-alert di load, maka selector css dengan nama hidden akan di hapus.
    modalAlert.classList.remove("hidden");
}

function tutupModalAlert()
{
    modalAlert.classList.add("hidden");
}

document.addEventListener('DOMContentLoaded',
function(){
    tampilkanModalAlert();
});

tombolTutup.addEventListener("click",
tutupModalAlert);

// mengaktifkan javascript pada saat halaman dimuat/ load
document.addEventListener("DOMContentLoaded", ()=>{
// daftarkan variable burgerBtn
const burgerBtn = document.getElementById("burgerBtn");
// daftarkan variabel navLinks
const navLinks = document.getElementById("navLinks");
//daftarkan variabel dropdowns
const dropdowns = document.getElementById("dropdown");
//daftarkan variable tombol light/darkmode
const themeToggle = document.getElementById ("themeToggle")

// tampilkan nav ketika tombol diklik
burgerBtn.addEventListener("click", ()=>{
    // tampilkan kembali navLinks
    navLinks.classList.toggle("show");
    // jika navLinks nya tidak aktif, maka tutup dropdown nya
    if(!navLinks.classList.contains("show")) {
        dropdowns.forEach((d) => d.classList.remove("open"));
    }
});

//dark mode
//cek prerefensi sebelumnya
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add ("dark-mode");
    themeToggle.textContent = "☀️";
}


//tombol toggel mode
themeToggle.addEventListener ("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark =  document.body.classList.contains ("dark-mode");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", idDark ? "dark" : "light");
});

});