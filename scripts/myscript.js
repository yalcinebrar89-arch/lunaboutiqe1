function sil(id, fiyat)
{
    document.getElementById(id).remove();

    let toplamYazi = document.getElementById("toplam");
    let mevcutToplam = parseInt(toplamYazi.innerHTML);

    mevcutToplam = mevcutToplam - fiyat;

    toplamYazi.innerHTML = mevcutToplam;
}

function siparisTamamla()
{
    alert("Siparişiniz başarıyla oluşturuldu.");
}
const sorular = [

{
    soru:"Oversize giyim neyi ifade eder?",

    cevaplar:[
        "Dar Kalıp",
        "Bol Kesim",
        "Spor Ayakkabı"
    ],

    dogru:1
},

{
    soru:"Blazer hangi ürün türüdür?",

    cevaplar:[
        "Ceket",
        "Etek",
        "Elbise"
    ],

    dogru:0
},

{
    soru:"Triko ürünler genellikle hangi mevsimde tercih edilir?",

    cevaplar:[
        "Kış",
        "Yaz",
        "İlkbahar"
    ],

    dogru:0
}

];

let soruIndex = 0;
let puan = 0;

function soruGoster()
{
    const soruAlani = document.getElementById("soru");
    const cevapAlani = document.getElementById("cevaplar");

    soruAlani.innerHTML = sorular[soruIndex].soru;

    cevapAlani.innerHTML = "";

    sorular[soruIndex].cevaplar.forEach((cevap,index)=>{

        const btn = document.createElement("button");

        btn.innerHTML = cevap;

        btn.onclick = function()
        {
            cevapKontrol(btn,index);
        };

        cevapAlani.appendChild(btn);

    });
}

function cevapKontrol(btn,index)
{
    if(index === sorular[soruIndex].dogru)
    {
        btn.classList.add("dogru");

        puan++;

        setTimeout(function(){

            soruIndex++;

            if(soruIndex < sorular.length)
            {
                soruGoster();
            }
            else
            {
                document.getElementById("quiz-container").innerHTML =
                "<h2>Test Tamamlandı</h2><p>Puanınız: "
                + puan +
                " / "
                + sorular.length +
                "</p>";
            }

        },1000);
    }
    else
    {
        btn.classList.add("yanlis");
    }
}

window.onload = soruGoster;