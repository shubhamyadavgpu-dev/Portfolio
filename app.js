    const glow = document.getElementById('cursorGlow');

        document.addEventListener('mousemove', e => {

            glow.style.left = e.clientX + 'px';

            glow.style.top = e.clientY + 'px';

        });



        // scroll reveal

        const observer = new IntersectionObserver(entries => {

            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });

        }, { threshold: 0.12 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));



        // typewriter for subtitle

        const phrases = ['B.Tech CSE Student · Java · Full-Stack Development', 'Building Practical Web Applications', 'Exploring AI-Powered Applications'];

        let pi = 0, ci = 0, deleting = false;

        const target = document.getElementById('typeTarget');

        function type() {

            const phrase = phrases[pi];

            if (!deleting) {

                target.textContent = phrase.slice(0, ci + 1);

                ci++;

                if (ci === phrase.length) { deleting = true; setTimeout(type, 2200); return; }

            } else {

                target.textContent = phrase.slice(0, ci - 1);

                ci--;

                if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }

            }

            setTimeout(type, deleting ? 45 : 80);

        }

        setTimeout(type, 1200);
