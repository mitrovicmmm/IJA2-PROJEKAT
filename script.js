let uredjaji = [
    `Apple iPhone je vrhunski pametni telefon poznat po svom elegantnom dizajnu, naprednoj tehnologiji i besprekornoj performansi. Sa spektakularnim Retina ekranom, iPhone pruža žive boje i oštar detalj, savršen za pregledanje fotografija, videa i aplikacija. Pokreće ga najnoviji A-serijski čip, što omogućava brzu performansu, glatko multitasking iskustvo i uživanje u igrama.

    Sa naprednim kamerama, iPhone beleži izvanredne fotografije i video zapise, čak i pri slabom osvetljenju, dok funkcije poput Portretnog moda i Noćnog moda dodaju dubinu i jasnoću vašim slikama. iPhone takođe ima Face ID za sigurnu autentifikaciju i Apple Pay za praktične, beskontaktne plaćanja.
    
    iPhone radi na iOS-u, intuitivnom i sigurnom operativnom sistemu kompanije Apple, koji nudi besprekorno korisničko iskustvo sa pristupom milionima aplikacija na App Store-u. Bilo da pregledavate internet, strimujete sadržaj ili ostajete povezani sa prijateljima i porodicom, iPhone nudi neuporedivu performansu i pouzdanost, čineći ga savršenim izborom za ljubitelje tehnologije i svakodnevne korisnike.`,
    `Apple iPad je svestrani tablet poznat po svom sjajnom ekranu, snažnoj performansi i neuporedivoj prenosivosti. Sa prelepim Retina ekranom, iPad nudi jasne detalje i žive boje, savršene za gledanje filmova, kreiranje umetnosti ili surfanje internetom. Pokreće ga A-serijski čip, pružajući glatku performansu, bilo da igrate igre, obavljate više zadataka ili koristite zahtevne aplikacije.

    iPad ima različite modele koji odgovaraju različitim potrebama, od kompaktnog iPad mini do velikog iPad Pro. Njegove napredne kamere beleže detaljne fotografije i 4K video zapise, dok funkcije poput podrške za Apple olovku i Smart Keyboard čine iPad moćnim alatom za kreativnost i produktivnost.
    
    Pokrenut na iPadOS-u, Apple-ovom operativnom sistemu za tablete, iPad nudi besprekorno korisničko iskustvo sa pristupom širokom spektru aplikacija na App Store-u. Bilo da radite, učite ili jednostavno uživate u zabavi, iPad pruža premijum iskustvo sa dugim vekom baterije i pouzdanošću koju očekujete od Apple-a.`,
    `MacBook je ikonični laptop kompanije Apple poznat po svom elegantnom dizajnu, snažnoj performansi i impresivnom veku baterije. Sa prelepim Retina ekranom, MacBook pruža oštar tekst i žive boje, savršen za rad, kreativnost i zabavu. Pokreće ga Apple-ov M-serijski čip, što pruža brzu performansu i efikasno upravljanje energijom, omogućavajući vam da se lako nosite sa zahtevnim zadacima.

    MacBook je dostupan u nekoliko modela, uključujući ultra prenosivi MacBook Air i moćni MacBook Pro. Bez obzira da li ste student, profesionalac ili kreativac, postoji MacBook koji odgovara vašim potrebama. Tastatura MacBook-a je udobna i precizna, a trackpad je veliki i responsivan, što olakšava navigaciju.
    
    Pokrenut na macOS-u, Apple-ovom desktop operativnom sistemu, MacBook nudi besprekorno korisničko iskustvo sa pristupom širokom spektru aplikacija na Mac App Store-u. Bilo da uređujete fotografije, pišete kod ili surfujete internetom, MacBook pruža izuzetnu performansu i pouzdanost, čineći ga savršenim izborom za one koji zahtevaju najbolje.`
];

function ispis(n) 
{
    let opis = document.getElementById("opis_proizvoda");
    opis.style.fontSize = "20px";
    if (n == 1)
    {
        opis.innerHTML = "<p>" + uredjaji[0] + "</p>"; 
    }
    else if(n == 2)
    {
        opis.innerHTML = "<p>" + uredjaji[1] + "</p>"; 
    }
    else if(n == 3)
    {
        opis.innerHTML = "<p>" + uredjaji[2] + "</p>";
    }
    
}

let ukupna_cena = 0;

let proizvodi = ['iPhone 14 PRO', 'MacBook PRO 13"', 'MacBook PRO 16"', 'iPhone 15 PRO', 'iPhone 15', 'MacBook AIR 13"', 'Apple Watch Series 7', 'Apple iPad PRO'];

let cene = [650, 1450, 2400, 950, 1000, 1450, 400, 800];

function kupovina(num)
{
    let input = -1;

    while(input < 1 || input > 10)
    {
        input = parseInt(prompt("Koliko proizvoda zelite da uzmete?"));
    }
    ukupna_cena = ukupna_cena + (cene[num] * input);
    console.log("Kupili ste " + proizvodi[num] + "!");
    console.log("Ukupna cena je: " + ukupna_cena + "$");
}

function preuzimanje_podataka()
{
    let ime1 = document.registracija.ime.value;
    let email1 = document.registracija.email.value;
    let sifra1 = document.registracija.sifra.value;

    console.log("Ime i prezime: " + ime1);
    console.log("Email: " + email1);
    console.log("Sifra: " + sifra1);
}