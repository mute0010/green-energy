// Load images on page load
function preloader() {
    const imagesList = [
        "./img/img-1.png",
        "./img/img-2.png",
        "./img/img-3.png"
    ];

    const images = [];

    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }

    console.log(`Preloaded images:
    ${images[0].src}
    ${images[1].src}
    ${images[2].src}`);
}

window.addEventListener("load", preloader);

// Get all buttons
const buttons = document.querySelectorAll(".buttons button");

// Resource object
const resources = {
    save: {
        headingContent: "Save Electricity at Home",
        bodyText: "Simple habits at home can help reduce the cost of electricity. Turning off lights, using LED bulbs, and unplugging devices can help households save money while reducing energy consumption.",
        imgUrl: "./img/img-1.png",
        imgAlt: "energy saving light bulb"
    },

    solar: {
        headingContent: "Affordable Solar Options",
        bodyText: "Affordable solar options such as payment plans and shared solar programs help more families use renewable energy. These choices reduce the pressure of paying a large amount at once.",
        imgUrl: "./img/img-2.png",
        imgAlt: "solar panels on a roof"
    },

    second: {
        headingContent: "Second-hand Energy Equipment",
        bodyText: "Buying refurbished solar panels or second-hand energy-saving equipment can lower the cost of using green energy. This gives households a cheaper way to make more sustainable choices.",
        imgUrl: "./img/img-3.png",
        imgAlt: "second hand energy equipment"
    }
};

// Get content container
const content = document.getElementById("content");

// Handle button clicks
function handleSelection(event) {

    for (let i = 0; i < buttons.length; i++) {

        if (buttons[i].hasAttribute("id")) {

            buttons[i].removeAttribute("id");

        }

    }

    event.target.setAttribute("id", "active-button");

    const selectedButton = event.target.dataset.content;

    content.innerHTML = `
        <h1>${resources[selectedButton].headingContent}</h1>
        <img src="${resources[selectedButton].imgUrl}" alt="${resources[selectedButton].imgAlt}">
        <p>${resources[selectedButton].bodyText}</p>
    `;
}

// Register click events
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", handleSelection);

}