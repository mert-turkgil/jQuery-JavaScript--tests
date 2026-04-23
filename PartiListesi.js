function Parti(){
var ziyaretList = ["Mert", "Eşek", "Tezek","Mezek","Buse","Kesek"]
var VarMı = prompt("Parti listemde var mısın?");
if(ziyaretList.includes(VarMı))
{
    return "Hoşgeldin "+VarMı
}else{
    return "Üzgünüm bir dahaki sefere"
}
}

console.log(Parti());