
const songs = [
    [
        "Tired of Love",
        "Penelope Road",
        "Evan Oh",
        "Chester Johnston",
        "Evan Oh"
    ],
    [
        "Somebody That I Used To Know",
        "Gotye ft. Kimbra",
        "Jack Johnson and Smaira Sanduja",
        "Chester Johnston",
        "Jason Fieler"
    ],
    [
        "Somebody to Love",
        "Queen",
        "Meredith Miller",
        "Chester Johnston",
        "Nathan Rusli"
    ],
    [
        "Superstition",
        "Stevie Wonder",
        "Danielle Kessler",
        "Jack Johnson",
        "Jason Fieler"
    ],
    [
        "Rivers & Roads",
        "The Head and the Heart",
        "Evan Oh, Eden Kim, Jesus Miranda",
        "Jack Johnson",
        "Christina Ju, Ryan Kitchen, Evan Pfost"
    ],
    [
        "Talk it Up",
        "Sammy Rae",
        "Smaira Sanduja",
        "Chester Johnston",
        "Evan Oh"
    ],
    [
        "Comin’ Home Baby",
        "Michael Buble, Boyz II Men",
        "Lucas Philput and Meredith Miller",
        "Chester Johnson",
        "Haley Khaitan"
    ],
    [
        "Fall In Love Alone",
        "Stacey Ryan",
        "Lilli Harding",
        "Chester Johnston",
        "Evan Oh"
    ],
    [
        "She Looks So Perfect",
        "5 Seconds of Summer",
        "Jesus Miranda",
        "Chester Johnston",
        "Jason Fieler"
    ],
    [
        "Alumni Song",
        "",
        "Lilli Harding and Danielle Kessler",
        "Chester Johnston",
        "MEMO Alumni"
    ],
    [
        "Red Wine Supernova",
        "Chappell Roan",
        "Meredith Miller and Ossyris Bury",
        "Chester Johnston",
        "Harrison Rosson"
    ],
    [
        "Counting Stars",
        "OneRepublic",
        "Christian Parker",
        "Chester Johnston",
        "Evan Oh"
    ],
    [
        "Don’t You Worry ’Bout A Thing",
        "Tori Kelly",
        "Christina Rizos",
        "Chester Johnston",
        "Evan Oh"
    ]
];

const roster = {
    Sopranos: [
        "Lilli Harding",
        "Christina Rizos",
        "Alora Williams",
        "Danielle Kessler"
    ],

    Altos: [
        "Smaira Sanduja",
        "Eden Kim",
        "Ossyris Bury",
        "Suzanne Fox",
        "Alexsa McKeown"
    ],

    Tenors: [
        "Jack Johnson",
        "Meredith Miller",
        "Jesus Miranda",
        "Thomas Herbert",
        "Christian Parker"
    ],

    Basses: [
        "Sam Yun",
        "Evan Oh",
        "Lucas Philput",
        "Chester “The Jester” Johnston"
    ]
};

function el(tag, text, cls) {
    const element = document.createElement(tag);

    if (text) {
        element.textContent = text;
    }

    if (cls) {
        element.className = cls;
    }

    return element;
}

// Generate the concert setlist

songs.forEach(([title, artist, solo, vp, arr], i) => {
    const card = el("article", null, "song");

    card.append(
        el("span", String(i + 1).padStart(2, "0"), "number")
    );

    const body = el("div");

    body.append(el("h4", title));

    if (artist) {
        body.append(el("p", artist, "artist"));
    }

    const dl = el("dl");

    const credits = [
        ["Soloist(s)", solo],
        ["VP", vp],
        ["ARR", arr]
    ];

    for (const [label, value] of credits) {
        dl.append(
            el("dt", label),
            el("dd", value)
        );
    }

    body.append(dl);
    card.append(body);

    let section;

    if (i < 6) {
        section = "first";
    } else if (i < 12) {
        section = "second";
    } else {
        section = "extra";
    }

    document.getElementById(section).append(card);
});

// Generate the member roster

Object.entries(roster).forEach(([part, names]) => {
    const card = el("article", null, "voice");

    card.append(el("h3", part));

    const list = el("ul");

    names.forEach(name => {
        list.append(el("li", name));
    });

    card.append(list);

    document.getElementById("roster").append(card);
});
