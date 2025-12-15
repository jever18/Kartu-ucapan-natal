const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const isOpened = ref(false);
        const isPlaying = ref(false);
        let music;

        onMounted(() => {
            // Ambil elemen audio setelah DOM dimuat
            music = document.getElementById('christmasMusic');
            // Coba putar musik secara default (meskipun sering diblokir browser)
            if (music) {
                music.play().then(() => {
                    isPlaying.value = true;
                }).catch(error => {
                    console.error("Autoplay diblokir:", error);
                    // Biarkan isPlaying false, user harus klik tombol
                });
            }
        });

        // Fungsi utama untuk membuka kartu
        const openCard = () => {
            if (!isOpened.value) {
                isOpened.value = true;
                console.log("Kartu telah dibuka!");
                
                // Coba putar musik saat dibuka (jika diblokir sebelumnya)
                if (music && !isPlaying.value) {
                    music.play().then(() => {
                        isPlaying.value = true;
                    }).catch(error => {
                        console.error("Gagal memutar musik saat klik:", error);
                    });
                }
            }
        };

        // Fungsi untuk mengontrol tombol musik
        const toggleMusic = () => {
            if (music) {
                if (isPlaying.value) {
                    music.pause();
                } else {
                    music.play();
                }
                isPlaying.value = !isPlaying.value;
            }
        };

        return {
            isOpened,
            isPlaying,
            openCard,
            toggleMusic
        };
    }
}).mount('#app');
