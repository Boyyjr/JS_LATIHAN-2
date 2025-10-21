const tombol = document.getElementById('btnSubmit');

tombol.addEventListener('click', function() {
    
    const namaDepan = document.getElementById('namaDepan').value;
    const namaBelakang = document.getElementById('namaBelakang').value;
    const nilaiAngka = parseFloat(document.getElementById('nilaiAngka').value);
    
    let nilaiHuruf = '';

    if (nilaiAngka >= 85) {
        nilaiHuruf = 'A';
    } else if (nilaiAngka >= 80) {
        nilaiHuruf = 'A-';
    } else if (nilaiAngka >= 75) {
        nilaiHuruf = 'B+';
    } else if (nilaiAngka >= 70) {
        nilaiHuruf = 'B';
    } else if (nilaiAngka >= 65) {
        nilaiHuruf = 'B-';
    } else if (nilaiAngka >= 60) {
        nilaiHuruf = 'C+';
    } else if (nilaiAngka >= 55) {
        nilaiHuruf = 'C';
    } else if (nilaiAngka >= 40) {
        nilaiHuruf = 'D';
    } else {
        nilaiHuruf = 'E';
    }

    console.log(`Nama Lengkap : ${namaDepan} ${namaBelakang}.`);
    console.log(`Nilai Angka  : ${nilaiAngka}`);
    console.log(`Nilai Huruf  : ${nilaiHuruf}`);
});