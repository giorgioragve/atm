const correctPin = '0420';
const maxAttempts = 3;

let attempts = 0;
let unlocked = false;
let cancelled = false;

while (attempts < maxAttempts) {
    const answer = prompt(`შეიყვანე PIN (დარჩა ${maxAttempts - attempts} ცდა):`);

    if (answer === null) {
        cancelled = true;
        break;
    }
    const pin = answer.trim();
    if (pin === '') {
        console.log('PIN ცარიელია — ცდა არ ჩაითვალა');
        continue;
    }
    attempts++;
    if (pin === correctPin) {
        unlocked = true;
        break;
    }

    console.log(`არასწორი PIN (ცდა ${attempts} / ${maxAttempts})`);
}

if (unlocked) {
    console.log(`PIN სწორია — ${attempts} ცდით`);
    alert('მოგესალმებით! ბარათი განბლოკილია');
} else if (cancelled) {
    console.log('ოპერაცია გაუქმდა');
    alert('ოპერაცია გაუქმდა');
} else {
    console.log('ბარათი დაიბლოკა');
    alert(`${maxAttempts} არასწორი ცდა — ბარათი დაიბლოკა`);
}