const CENTER = [ "#start","#inea","#magic", "#anathema", "#technology", "#beyond"];
 
const FEATURES = [
    {
        id: "start",
        title: "Where Do I Start?",
        body: "Details",
        tone: "a",
    },
    {
        id: "inea",
        title: "What Kind of LARP is Inea?",
        body: "Details",
        tone: "b",
        reverse: true,
    },
    {
        id: "magic",
        title: "How Does Magic Work?",
        body: "Details",
        tone: "a",
    },
    {
        id: "anathema",
        title: "What is an Anathema?",
        body: "Details",
        tone: "b",
        reverse: true,
    },
    {
        id: "technology",
        title: "What Kind of Technology Exists?",
        body: "Details",
        tone: "a",
    },
    {
        id: "beyond",
        title: "What Exisits Beyond These Lands?",
        body: "Details",
        tone: "b",
        reverse: true,
    },
];

const Overview = () => `
    <section class="overview" id="overview">
        <div>
            <h2>OVERVIEW</h2>
            <p>As you get started with Inea you'll find that there is a lot of lore you'll see that is there for you to dig through. This section is dedicated to helping to answer some of the initial questions you may have as you start to dig through all of the lore, details, rules, cultures, and ideas that Inea presents.</p>
            <p>If you get too overwhelmed, don't worry. Take everything one step at a time and remember that you can reach out whenever you need and for whatever reason, and our staff will be glad to help and answer questions.</p>
        </div>
    </section><br><br>`;
 
const Feature = ({ id, title, body, reverse, tone }) => `
    <section ${id ? `id="${id}"` : ""} class="${reverse ? "band" : ""}">
        <div class="row ${reverse ? "alt" : ""}">
            <div>
                <h2>${title}</h2>
                <p>${body}</p>
            </div>
            <div class="img ${tone}" role="img" aria-label="Decorative placeholder"></div>
        </div>
    </section>`;
 
document.getElementById("app").innerHTML = `
${Overview()}
<div id="info">${FEATURES.map(Feature).join("")}</div>`;
 
document.querySelectorAll(`a[href^="#"]`).forEach((a) => {
    a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!CENTER.includes(href)) return;
        const el = document.querySelector(href);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});