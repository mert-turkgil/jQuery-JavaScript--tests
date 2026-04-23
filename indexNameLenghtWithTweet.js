var denemePromt = prompt("Tweet Yaz");
var YaziMiktar = denemePromt.length;
var Kalan = YaziMiktar - 225;
var Kes = denemePromt.slice(0,140);
alert("Şu kadar "+ YaziMiktar+" Yazdın. Kalan hakkın "+ Kalan + "Kaldı." );
alert("Optimal yazı miktarı "+ Kes);
