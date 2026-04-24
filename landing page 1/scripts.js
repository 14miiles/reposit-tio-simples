const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const itens = document.querySelectorAll('.item')//queryselector é para achar classes no html
const dots = document.querySelectorAll('.dot');//queryselectorALL é pra quando e mais de um
const numberIndicator = document.querySelector('.numbers');
const list = document.querySelector('.list')
const buton = document.querySelectorAll('.btn');

let active = 0;
const total = itens.length//length (fala quantos pontos tem dentro da caixa ao todo)
let timer;

function update(direction){

    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    if(direction > 0){
        active = active + 1

        if(active === total){
            active = 0
        }
    } 
    
    else if(direction < 0){
        active = active - 1
        if(active < 0){
            active = total - 1
        }
    }

    itens[active].classList.add('active')
    dots[active].classList.add('active')

    numberIndicator.textContent = String(active + 1).padEnd('2,0')// padend completa com zero à esquerda até ter 2 caracteres

}

clearInterval(timer) //mudar o tema sozinho a cada segundos 
timer = setInterval(() => {
        update(1)
    }, 5000);


prevButton.addEventListener('click', () => {//addEventListener serve para ouvir o que o usuario faz, nesse caso "click"
    update(-1)
})

nextButton.addEventListener('click', () => {
    update(1)
})

function scrollToSection(){
    const section = document.getElementById("produtos");

    window.scrollTo({
        top: section.offsetTop - 120,
        behavior: "smooth"
    });
}

const players = document.querySelectorAll(".player");

players.forEach(player => {
    const audio = player.querySelector("audio");
    const btn = player.querySelector(".play-btn");
    const progress = player.querySelector(".progress");
    const bar = player.querySelector(".bar");
    const time = player.querySelector(".time");

    btn.addEventListener("click", () => {
        if(audio.paused){
            audio.play();
            btn.textContent = "⏸";
        } else {
            audio.pause();
            btn.textContent = "▶";
        }
    });

    audio.addEventListener("timeupdate", () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + "%";

        const minutes = Math.floor(audio.currentTime / 60);
        const seconds = Math.floor(audio.currentTime % 60)
            .toString()
            .padStart(2, "0");

        time.textContent = `${minutes}:${seconds}`;
    });

    bar.addEventListener("click", (e) => {
        const rect = bar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;

        audio.currentTime = (clickX / width) * audio.duration;
    });
});
