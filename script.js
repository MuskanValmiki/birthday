const wishes = [
            "May your year be as sweet as this cake!",
            "Cheers to another trip around the sun!",
            "Hope all your wishes come true today.",
            "Sending you smiles for every moment of your special day.",
            "Wishing you endless happiness and success.",
            "May your birthday be as amazing as you are!",
            "May today be the start of a wonderful new chapter.",
            "Have a blast and eat all the cake you want!",
            "May your dreams take flight this year!",
            "Every moment with you is a gift. I hope your birthday is filled with all the love and joy you bring into my life. Happy birthday, Gelu!",
            "You are my best friend and my everything. On your special day, I just want to remind you how much you mean to me. Happy Birthday, Gelu—I love you forever!"
        ];

        function changeWish() {
            const wishElem = document.getElementById('wish');
            let index;
            do {
                index = Math.floor(Math.random() * wishes.length);
            } while (wishes[index] === wishElem.textContent); // avoid repeat
            wishElem.style.color = "#FF64A7";
            setTimeout(() => {
                wishElem.textContent = wishes[index];
                wishElem.style.color = "#353535";
            }, 250);
        }

        // Cake click generates wish and a quick wiggle animation reset
        document.querySelector('.cake').addEventListener('click', () => {
            changeWish();
            const cake = document.querySelector('.cake');
            cake.style.animation = 'none';
            setTimeout(() => {
                cake.style.animation = '';
            }, 10);
        });