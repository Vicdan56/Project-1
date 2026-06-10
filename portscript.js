const quotes = [

`Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus accusamus aspernatur incidunt, molestias veritatis repudiandae rem eligendi natus. Laborum ipsum officiis deleniti tempore nobis velit. Lorem ipsum dolor sit amet consectetur adipisicing elit.`,

`Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat vero dignissimos illum recusandae. Quisquam iste ea molestiae numquam accusamus dolores, sequi tempora nam reiciendis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque exercitationem aliquid nemo.`,

`Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus accusantium quidem adipisci exercitationem architecto. Voluptate officiis nihil quis doloremque consequatur. Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo deserunt asperiores laboriosam.`,

`Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi eveniet labore fugit eaque reiciendis. Voluptatibus veniam deleniti aperiam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, dolore dolorem.`

];

const button = document.getElementById("quoteBtn");
const quoteBox = document.getElementById("quoteBox");

button.addEventListener("click", () => {

    const random =
        quotes[Math.floor(Math.random() * quotes.length)];

    quoteBox.classList.remove("fade-in");

    void quoteBox.offsetWidth;

    quoteBox.innerHTML = random;

    quoteBox.classList.add("fade-in");

});

const revealElements =
document.querySelectorAll(".reveal");

function revealSections(){

    revealElements.forEach(section => {

        const top =
        section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();

const cursor =
document.getElementById("cursor");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left =
    e.clientX + "px";

    cursor.style.top =
    e.clientY + "px";

});