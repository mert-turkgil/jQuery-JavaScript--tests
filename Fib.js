function Parti(n) {
    // 0 veya negatif n durumu için koruma
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    const Sayi = [0, 1];

    // Sayi.length dizide kaç eleman olduğunu söyler. 
    // n tane eleman olana kadar döngü devam etmeli.
    while (Sayi.length < n) {
        let sonraki = Sayi[Sayi.length - 1] + Sayi[Sayi.length - 2];
        Sayi.push(sonraki);
    }

    return Sayi;
}

// n=15 gönderdiğinde 377'ye kadar olan listeyi alırsın:
console.log(Parti(15));