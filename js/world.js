const CENTER = [ "#start","#inea","#magic", "#anathema", "#technology", "#beyond"];
 
const FEATURES = [
    {
        id: "inea",
        title: "What Kind of LARP is Inea?",
        body: "Inea is a high fantasy adventure LARP. It's story-based, meaning that there is a focus on immersion and world-building, as well as the players navigating through the world in a way that they choose. A lot of emphasis is placed on the players, allowing them to build a story with our Story Team to help ensure that we're able to tell the version of the tale that fits who is participating in it.</p><p>As you play, the world will shift and change around you. Whether it is the roleplay of the various factions that you can meet, or whether it is the actual mechanics of the world as you unlock some of the secret lore that exists - that remains to be seen based on the actions that you take.</p>",
        image: "pics/extra1.jpg",
        alt: "Man standing under dead branches",
        tone: "b",
        reverse: true,
    },
    {
        id: "magic",
        title: "How Does Magic Work?",
        body: "Magic = Chaos in Inea. For most people, that means magic is almost treated as a pest. From the minor effects like random color changes or sparkling in the air, to dramatic things like magical storms and surges - for the majority of Inea magic is a force that you hope to avoid more than one you try to tame. In fact, common people cannot tame magic at all no matter how hard they try. It is simply beyond them.</p><p>There are a few things that are commonly known about magic: it is drawn to things with particularly complicated structures (particularly mechanical things) and it is drawn to strong emotional reactions. In either of these situations you are more likely to see magic suddenly spring up, offering benefits or causing problems as the case may be.",
        image: "pics/discovery2.jpg",
        alt: "Three people sitting around giant log.",
        tone: "a",
    },
    {
        id: "anathema",
        title: "What is an Anathema?",
        body: "Why, you are an Anathema, dear player!</p><p>To explain a bit further than the quickstart guide, anathema are those who are able to control magic despite it's naturally chaotic nature. For this reason, anathema are both loved and hated all over the face of the world, and varying wildly depending on the culture or nation that you find yourself in.</p><p>Unfortunately, that power comes with a large amount of danger. Anathema are unable to stay in one location for long due to horrors: creatures from another world that appear wherever an anathema is present. The longer that you stay in one place, the more dangerous the horrors appear and the more deadily the situation becomes. Most anathema spend the rest of their lives on the run from horrors and from the cultures who particularly hate and wish to destroy them - each for their own reasons. It is a large part of the reason that characters in this game keep moving.",
        image: "pics/extra3.jpg",
        alt: "Man in armor sitting in river.",
        tone: "b",
        reverse: true,
    },
    {
        id: "technology",
        title: "What Kind of Technology Exists?",
        body: "While some of the cultural costuming can suggest higher levels of technology, this is more due to the ease of access to get those costumes in our world than because our specific technology exists in Inea. Technology in Inea is slim and difficult to really find. Because of magic's draw to complicated things, more than a few systems that work off of eachother (pulleys, levers, springs, etc.), magic will become strong and more chaotic in areas where it finds these things. Anathema may be able to control it, but they can't stop it from having bursts of power randomly near highly mechanical items. So most of the technology in Inea hovers around the ancient greek and roman times, with a few forays into medieval. The trick is: the more a person has to take an action on an object rather than it doing something on its own, the less likely magic is to show up.",
        image: "pics/research.jpg",
        alt: "Woman with book and quill on beach",
        tone: "a",
    },
    {
        id: "beyond",
        title: "What Exisits Beyond Inea/What is a Leviathan?",
        body: "Inea is small, as you can probably tell. It's roughly the size of Europe, so not too difficult to travel from one side of it to another if you're determined and capable. But I can hear the scientist in you cry, &quot;That doesn't make sense scientifically!&quot; Don't worry - we agree.</p><p>The actual planet that Inea exists on is likely far larger than the land mass that you see. However, no one has ever gotten into the deeper waters of Inea and lived. This is because of creatures known as Leviathan - massive city-sized monstrosities that live in the deep waters around the two continents. Inean sailors rarely if ever venture out into the deep water - afraid of the dangers that these Leviathan pose. After all, they are not only massive and strone, they are also incredibly territorial</p><p>As of the current time in Inea, no one has ever been able to make it past the borders that the Leviathan impose and return - so whether any of the thrill seekers who attempt it have actually made it... well, that secret is either with them on another land, or it died with them.</p>",
        image: "pics/eisak2.jpg",
        alt: "Man looking off of bridge.",
        tone: "b",
        reverse: true,
    },
    {
        id: "wizard",
        title: "Who is Qedjix the Wizard?",
        body: "<p>Pronounced &quote;KEHD-jix&quot;, Qedjix the wizard was a strange anathema that lived around 300-500 years ago. The exact timeline is unclear, and a lot of the stories that remain of the man indicate that he lived for a very, very long time. Much longer than any normal human man should be able to live. Many times he shows up in stories as a sort of trickster god, causing mischief and problems for people who cross him, but otherwise not really engaging with most of the world politics of the time.</p><p>At this point, he's such a figure of legend that many anathema will have heard of him at some point, just because they'll be somewhat compared to him. What exactly happened to him? No one actually knows. Most of the stories say he just vanished one day - poof - and hasn't been seen or heard about in the centuries since.",
        image: "pics/oldie.jpg",
        alt: "Old woman looking at camera",
        tone: "a",
    },
];

const Overview = () => `
    <section class="overview" id="overview">
        <div>
            <h2>OVERVIEW</h2>
            <p>As you get started with Inea you'll find that there is a lot of lore you'll see that is there for you to dig through. This section is dedicated to helping to answer some of the initial questions you may have as you start to dig through all of the details, rules, cultures, and ideas that Inea presents.</p>
            <p>This section is specifically to help narrow down exactly what you should know going into the LARP. These are universal things, lore that effectively everyone should have interacted with and things that can ultimately change the way that your character is built and the way you engage with the roleplay and the gameplay of the story. While you don't necessarily need to know everything about your character to get started - you should at least know the things on this page.</p>
            <p>If you get too overwhelmed, don't worry. Take everything one step at a time and remember that you can reach out whenever you need and for whatever reason, and our staff will be glad to help and answer questions.</p>
        </div>
    </section><br><br>`;
 
const Feature = ({ id, title, body, reverse, tone, image, alt }) => `
    <section ${id ? `id="${id}"` : ""} class="${reverse ? "band" : ""}">
        <div class="row ${reverse ? "alt" : ""}">
            <div>
                <h2>${title}</h2>
                <p>${body}</p>
            </div>
            <div class="img ${tone}" role="img"
                aria-label="${image && alt ? alt : "Decorative placeholder"}"
                ${image ? `style="--photo: url('${image}')"` : ""}></div>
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