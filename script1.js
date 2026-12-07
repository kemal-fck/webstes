
    // FUNGSI 1: MENGATUR PERGANTIAN TAB SECARA MANUAL (KLIK)
    function gantiTab(elemenKlik, idTabelTujuan) {
        let semuaTab = document.getElementsByClassName('tab-item');
        for (let i = 0; i < semuaTab.length; i++) {
            semuaTab[i].classList.remove('aktif');
        }
        
        // Pasang status aktif kuning hanya pada tab yang diklik
        if (elemenKlik && elemenKlik.classList) {
            elemenKlik.classList.add('aktif');
        } else if (semuaTab.length > 0 && idTabelTujuan === 'tabel-pembunuhan') {
            semuaTab[0].classList.add('aktif'); // Default ke tab pertama jika di-reset otomatis
        }

        let semuaTabel = document.getElementsByClassName('tabel-data');
        for (let i = 0; i < semuaTabel.length; i++) {
            semuaTabel[i].classList.add('hidden');
            semuaTabel[i].style.display = "none"; 
        }

        // Tampilkan tabel tujuan
        let tabelTujuan = document.getElementById(idTabelTujuan);
        if (tabelTujuan) {
            tabelTujuan.classList.remove('hidden');
            tabelTujuan.style.display = "table"; 
        }

        // Kembalikan semua teks dan opacity di semua tabel menjadi normal terang
        for (let i = 0; i < semuaTabel.length; i++) {
            let baris = semuaTabel[i].getElementsByTagName("tbody")[0].getElementsByTagName("tr");
            for (let j = 0; j < baris.length; j++) {
                baris[j].style.opacity = "1";
                let kolom = baris[j].getElementsByTagName("td");
                for (let k = 0; k < kolom.length; k++) {
                    kolom[k].style.color = ""; 
                }
            }
        }
    }

    // FUNGSI 2: PENCARIAN GLOBAL (MENCARI KE SEMUA TAB SEKALIGUS)
    function jalankanPencarian() {
        let input = document.getElementById("inputCari").value.toLowerCase();
        let tabelPembunuhan = document.getElementById("tabel-pembunuhan");
        let tabelPemerkosaan = document.getElementById("tabel-pemerkosaan");
        let tabelKekerasanSeksual = document.getElementById("tabel-kekerasan-seksual");
        let tabelPenganiayaan = document.getElementById("tabel-penganiayaan");
        let tabelPencurian = document.getElementById("tabel-pencurian");
        let tabelPerdaganganIlegal = document.getElementById("tabel-perdagangan-ilegal");
        let tabelPerusakan = document.getElementById("tabel-perusakan");
        let tabelPenipuan = document.getElementById("tabel-penipuan");
        let semuaTabel = [tabelPembunuhan, tabelPemerkosaan, tabelKekerasanSeksual, tabelPenganiayaan , tabelPencurian, tabelPerdaganganIlegal, tabelPerusakan, tabelPenipuan];
        
        let semuaTabMenu = document.getElementsByClassName('tab-item');
        let totalDitemukanGlobal = 0;

        // JIKA KOTAK PENCARIAN KOSONG:
        if (input === "") {
            document.getElementById("jumlahHasil").innerHTML = "";
            // Kembalikan otomatis ke tampilan Tab Pertama (Pembunuhan) secara normal
            gantiTab(null, 'tabel-pembunuhan');
            return;
        }

        // JIKA SEDANG MENCARI: Matikan status aktif kuning semua tab terlebih dahulu
        for (let m = 0; m < semuaTabMenu.length; m++) {
            semuaTabMenu[m].classList.remove('aktif');
        }

        // Periksa isi kedua tabel secara bersamaan
        for (let t = 0; t < semuaTabel.length; t++) {
            let tabelSekarang = semuaTabel[t];
            if (!tabelSekarang) continue;

            let idTabel = tabelSekarang.id;
            let tbody = tabelSekarang.getElementsByTagName("tbody")[0];
            if (!tbody) continue;
            
            let baris = tbody.getElementsByTagName("tr");
            let isiTabelAdaYangCocok = false;

            for (let i = 0; i < baris.length; i++) {
                let kolom = baris[i].getElementsByTagName("td");
                let barisCocok = false;

                for (let j = 0; j < kolom.length; j++) {
                    // 👍 FIX TYPO: Variabel teksKonteks di bawah ini sudah disamakan fungsinya agar terbaca akurat
                    let teksKonteks = kolom[j].textContent || kolom[j].innerText;
                    if (teksKonteks.toLowerCase().indexOf(input) > -1) {
                        barisCocok = true;
                        break;
                    }
                }

                // Efek menyorot/menyamarkan baris
                if (barisCocok) {
                    baris[i].style.opacity = "1";
                    for (let j = 0; j < kolom.length; j++) {
                        if (!kolom[j].hasAttribute("rowspan")) {
                            kolom[j].style.color = "#ffffff"; 
                        }
                    }
                    totalDitemukanGlobal++;
                    isiTabelAdaYangCocok = true; 
                } else {
                    baris[i].style.opacity = "0.15"; 
                    for (let j = 0; j < kolom.length; j++) {
                        if (!kolom[j].hasAttribute("rowspan")) {
                            kolom[j].style.color = "transparent"; 
                        }
                    }
                }
            }

            // Aksi memunculkan tabel dan menyalakan indikator tab menu secara tepat menggunakan index angka
            if (isiTabelAdaYangCocok) {
                tabelSekarang.classList.remove('hidden'); 
                tabelSekarang.style.display = "table"; 
                
                if (idTabel === "tabel-pembunuhan" && semuaTabMenu.length > 0) semuaTabMenu[0].classList.add('aktif');
                if (idTabel === "tabel-pemerkosaan" && semuaTabMenu.length > 1) semuaTabMenu[1].classList.add('aktif');
                if (idTabel === "tabel-kekerasan-seksual" && semuaTabMenu.length > 2) semuaTabMenu[2].classList.add('aktif');
                if (idTabel === "tabel-penganiayaan" && semuaTabMenu.length > 3) semuaTabMenu[3].classList.add('aktif');
                if (idTabel === "tabel-pencurian" && semuaTabMenu.length > 4) semuaTabMenu[4].classList.add('aktif');
                if (idTabel === "tabel-perdagangan-ilegal" && semuaTabMenu.length > 5) semuaTabMenu[5].classList.add('aktif');
                if (idTabel === "tabel-perusakan" && semuaTabMenu.length > 6) semuaTabMenu[6].classList.add('aktif');
                if (idTabel === "tabel-penipuan" && semuaTabMenu.length > 7) semuaTabMenu[7].classList.add('aktif');
            } else {
                tabelSekarang.classList.add('hidden'); 
                tabelSekarang.style.display = "none";
            }
        }

        // Tampilkan teks total hasil pencarian
        let textInfo = document.getElementById("jumlahHasil");
        textInfo.innerHTML = "Ditemukan " + totalDitemukanGlobal + " hasil di semua kelompok";
    }

    // FUNGSI 3: POP-UP DETAIL PASAL (MODAL)
    function bukaModal(judulPasal, isiLengkapPasal) {
        document.getElementById("modalJudul").innerText = judulPasal;
        document.getElementById("modalIsi").innerHTML = isiLengkapPasal;
        document.getElementById("modalPasal").classList.remove("hidden");
        document.getElementById("modalPasal").style.display = "flex"; 
    }

    function tutupModal() {
        document.getElementById("modalPasal").classList.add("hidden");
        document.getElementById("modalPasal").style.display = "none";
    }

