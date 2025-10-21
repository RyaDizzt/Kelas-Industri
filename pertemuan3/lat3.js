var jumlahAngot = 10
var angkotAktif = 6
for(var noAngkot = 1; noAngkot <= jumlahAngot; noAngkot++)  
    if(noAngkot <= 6) {
        console.log('Angkot No.' + noAngkot + ' beroprasi');
        } else if(noAngkot ===9){
            console.log('Angkot No.' + noAngkot + ' lagi service')
            } else {
                console.log('Angkot No.' + noAngkot + ' lagi rusak')
        }