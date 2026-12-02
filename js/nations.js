const CENTER = [ "#aleriassi", "#azaldin", "#ciarza", "#deridia", "#drezhe", "#hadus", "#homeland", "#kaeralle", "#lasil", "#maresh", "#phelhar", "#saarden", "#wastes", "#wyld", "#zathea"];
 
const FEATURES = [
    {
        id: "aleriassi",
        title: "The Scholarship of Aleriassi",
        text: "One of the primary centers of knowledge in the western continent.",
        body: "<p>Known for one primary thing: The Great Library which also serves as the capital of the nation, the Aleriassi people and government all revolve around it. The entire system is based on the idea that knowledge is essential, and especially the fact that seeking after and collecting knowledge, relics, and artifacts is the goal of everyone who is present there. While originally this was a nation that served as a combination of Morosus and Amorone, it has since become a hub of knowledge for all cultures, even the Dakrian.</p><p>For the most part, even in the wars that have happened in the past between the Jicos Empire and the Hadus Empire - and the wars that have happened since between Deridia and Hadus, the people of Aleriassi have mostly remained neutral and have been treated as a third party - separate from either side of the conflict. Having their knowledge is often essential, and so neither side wishes to cause problems for them enough that the lose access to that knowledge.",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "azaldin",
        title: "The Azaldin Empire",
        text: "Home of the 15th Phoenix and one of the central points of commerce between the two continents.",
        body: "<p>The Azaldin Empire is one of the strongest nations on the eastern continent currently. With it's recent war with the Sostalian Empire finally coming to a close around a decade ago, the Azaldin Empire has flourished under the rule of it's Phoenix, the great Lady Hesperis. Though she is still young, only a mere fifteen years old, with the help of the five families who lead alongside her, she has done much to make it so that the Empire flourishes.</p><p>Many of the people who live here are focused around trade",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "ciarza",
        title: "Ciarza Dominance",
        text: "The High Seat of the Balance religion, and one of the largest collection of people with a deep hatred for and of anathema.",
        body: "Generally just called &quot;The Dominance&quot; by anyoen who is actually from the country, Ciarza has a rich and long history. Originally it was the central point of the Jicos Empire, one that spanned over most of the eastern continent, but that changed when it was destroyed by a nearly mythological character called Qedjix the Wizard",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "deridia",
        title: "The Kingdom of Deridia",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "drezhe",
        title: "Drezhe",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "hadus",
        title: "The Old Hadus Empire",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "homeland",
        title: "The Dakrian Isle (aka Homeland)",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "kaeralle",
        title: "The Republic of Kaeralle",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "lasil",
        title: "The Monastic Democracy of Lasil",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "maresh",
        title: "The Maresh Confederation",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "phelhar",
        title: "The Princedom of Phelhar",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "saarden",
        title: "The Saarden Meritocracy",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "sostalia",
        title: "The Sostalian Empire",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "wastes",
        title: "The Deserted Wastes of the Tehrux",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
    {
        id: "wyld",
        title: "The Jungles of Wyld",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "b",
        reverse: true,
    },
    {
        id: "zathea",
        title: "The Zathean Rebellion",
        text: "Summary",
        body: "Details",
        button: { label: "Doc Coming Soon", href: "[GOOGLE LINK HERE]" },
        tone: "a",
    },
];
 
const Feature = ({ id, title, text, body, button, reverse, tone }) => `
    <section ${id ? `id="${id}"` : ""} class="${reverse ? "band" : ""}">
        <div class="row ${reverse ? "alt" : ""}">
            <div>
                <h2>${title}</h2>
                <h3>${text}</h3>
                <p>${body}</p>
                ${button ? `<a class="btn" href="${button.href}">${button.label}</a>` : ''}
            </div>
            <div class="img ${tone}" role="img" aria-label="Decorative placeholder"></div>
        </div>
    </section>`;

    const Overview = () => `
    <section class="overview" id="overview">
        <div>
            <h2>Overview</h2>
            <p>PARDON OUR DUST! THIS PAGE IS UNDER CONSTRUCTION!</p>
            <p>Not to worry, it won't remain so for long. This page is empty for now as the nation information is still being fleshed out fully by the Story Team, due to some of the rules changes that are coming out in rulebook 2.0! These should become available as soon as the rulebook is also availalbe, with National docs coming out shortly afterwards.</p>
            <p>To make sure that the site pieces are ready to go, this page has been left in place so that we can reference it as we make changes before deploying the full site with the new rulebook.</p>
            <div class="btn-nations">
                <a class="btn" href="#aleriassi">Aleriassi</a>
                <a class="btn" href="#azaldin">Azaldin</a>
                <a class="btn" href="#ciarza">Ciarza</a>
                <a class="btn" href="#deridia">Deridia</a>
                <a class="btn" href="#drezhe">Drezhe</a>
                <a class="btn" href="#hadus">Hadus</a>
                <a class="btn" href="#homeland">Homeland</a>
                <a class="btn" href="#kaeralle">Kaeralle</a>
                <a class="btn" href="#lasil">Lasil</a>
                <a class="btn" href="#maresh">Maresh</a>
                <a class="btn" href="#phelhar">Phelhar</a>
                <a class="btn" href="#saarden">Saarden</a>
                <a class="btn" href="#wastes">Wastes</a>
                <a class="btn" href="#wyld">Wyld</a>
                <a class="btn" href="#zathea">Zathea</a>
            </div>
        </div>
    </section><br><br>`;
 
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