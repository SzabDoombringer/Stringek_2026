console.log(String.fromCharCode(65, 108, 109, 97));
console.log("   Java Script     ".trim());

//1. Fel.

if (nev) {
    let felhasznalo = nev.split(" ")[1];
    console.log(felhasznalo)
}

//2. Fel

let mondat = ("Kérlek adj meg egy mondatot! ");

let aBetu = 0;
for (let index = 0; index < mondat.length; index++) {
    if (mondat[index] === 'a') {
        aBetu++
    }
}

console.log(aBetu)

let szoveg = ("Kérlek adj meg egy mondatot! ");
let forditottSzoveg = ""

for (let i = szoveg.length; i >= 0; i--) {
    forditottSzoveg += szoveg[i]
}

console.log(forditottSzoveg)