
// ORGAN DATABASE

const organs = [
    {
        name: "Glenview Community Church",
        location: "Glenview, Illinois",
        description: "1999 John Paul Buzard / 2019 Berghaus Opus 21 organ.",
        image: "images/gcc.jpg",
        status: "available",
        link: "organs/gcc.html"
    }

    // Add more church organs here!
];


// DISPLAY ORGAN CARDS

const organGrid = document.getElementById("organGrid");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const organCount = document.getElementById("organCount");
const emptyMessage = document.getElementById("emptyMessage");


function displayOrgans() {

    const searchTerm = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredOrgans = organs.filter(organ => {

        const matchesSearch =
            organ.name.toLowerCase().includes(searchTerm) ||
            organ.location.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "all" ||
            organ.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    organGrid.innerHTML = "";

    organCount.textContent =
        `${filteredOrgans.length} ORGANS`;

    emptyMessage.hidden = filteredOrgans.length !== 0;

    filteredOrgans.forEach(organ => {

        const isAvailable = organ.status === "available";

        const card = document.createElement("article");
        card.className = "organ-card";

        const imageContainer = document.createElement("div");
        imageContainer.className = "organ-image";

        const imageLink = document.createElement("a");
        imageLink.setAttribute("aria-label", `View details for ${organ.name}`);

        const image = document.createElement("img");
        image.src = organ.image;
        image.alt = `Organ at ${organ.name}`;

        if (isAvailable) {
            imageLink.href = organ.link;
        }

        imageLink.appendChild(image);

        const status = document.createElement("span");
        status.className = `organ-status ${isAvailable ? "" : "soon"}`;
        status.textContent = isAvailable ? "AVAILABLE" : "COMING SOON";

        imageContainer.append(imageLink, status);

        const info = document.createElement("div");
        info.className = "organ-info";

        const location = document.createElement("div");
        location.className = "organ-location";
        location.textContent = organ.location;

        const title = document.createElement("h3");
        title.textContent = organ.name;

        const description = document.createElement("p");
        description.textContent = organ.description;

        const link = document.createElement("a");
        link.className = `organ-link ${isAvailable ? "" : "disabled"}`;
        link.textContent = isAvailable ? "EXPLORE ORGAN →" : "COMING SOON";

        if (isAvailable) {
            link.href = organ.link;
        } else {
            link.removeAttribute("href");
            link.setAttribute("aria-disabled", "true");
        }

        info.append(location, title, description, link);
        card.append(imageContainer, info);

        organGrid.appendChild(card);

    });
}


// SEARCH AND FILTER EVENTS

searchInput.addEventListener("input", displayOrgans);

statusFilter.addEventListener("change", displayOrgans);


// INITIALIZE HOMEPAGE

displayOrgans();
