
/* SS MOBILES - WEBSITE FUNCTIONALITY */

// Replace with your actual WhatsApp number.
// Format: 91 followed by your 10-digit number.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// Open WhatsApp with a prepared message
function sendWhatsApp(message) {
    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

// Product enquiry
function enquire(product) {
    const message =
        "Hello SS Mobiles!\n" +
        "I am interested in: " + product +
        "\nPlease share the price and details.";

    sendWhatsApp(message);
}

// Repair booking
function bookRepair(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const model = document.getElementById("model").value;
    const problem = document.getElementById("problem").value;
    const details = document.getElementById("details").value;

    const message =
        "SS MOBILES - REPAIR REQUEST\n\n" +
        "Name: " + name +
        "\nContact: " + phone +
        "\nMobile: " + model +
        "\nProblem: " + problem +
        "\nDetails: " + details;

    sendWhatsApp(message);
}

// Buy or sell used phones
let phoneMode = "sell";

function showForm(type) {
    phoneMode = type;

    const title = document.getElementById("formtitle");

    if (title) {
        title.innerText =
            type === "buy"
            ? "Find a Used Phone"
            : "Sell Your Old Phone";
    }

    const form = document.getElementById("formbox");

    if (form) {
        form.scrollIntoView({ behavior: "smooth" });
    }
}

function sendRequest(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const model = document.getElementById("model").value;
    const condition = document.getElementById("condition").value;
    const details = document.getElementById("details").value;

    const message =
        "SS MOBILES - " +
        (phoneMode === "buy"
        ? "USED PHONE BUYING ENQUIRY"
        : "OLD PHONE SELLING ENQUIRY") +
        "\n\nName: " + name +
        "\nContact: " + phone +
        "\nModel: " + model +
        "\nCondition: " + condition +
        "\nDetails: " + details;

    sendWhatsApp(message);
}
