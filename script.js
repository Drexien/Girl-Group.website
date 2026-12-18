
/* ================================= */
/* MOBILE NAVIGATION */
/* ================================= */

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {

    menuIcon.addEventListener("click", () => {

        navbar.classList.toggle("active");

        menuIcon.classList.toggle("bx-menu");
        menuIcon.classList.toggle("bx-x");

    });

    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuIcon.classList.add("bx-menu");
            menuIcon.classList.remove("bx-x");

        });

    });

}


/* ================================= */
/* SCROLL REVEAL ANIMATION */
/* ================================= */

const revealElements = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (reduceMotion) {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

} else {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

}


/* ================================= */
/* ACTIVE NAVIGATION */
/* ================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

if (sections.length > 0 && navLinks.length > 0) {

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 160;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

}


/* ================================= */
/* AUTOMATIC FOOTER YEAR */
/* ================================= */

const yearElement = document.querySelector("#year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ================================= */
/* SIX MEMBER PROFILES */
/* ================================= */

const members = {

    1: {
        name: "Drexien Lagahid",
        role: "01 / THE DREAMER",
        tagline: "A mind full of possibilities.",
        photo: "member1.jpg",
        bio: "He is an ambitious, imaginative, and creative individual who enjoys exploring new ideas and expressing herself. With a passion for learning and personal growth, she embraces challenges and stands out through her unique perspective, determination, and willingness to turn her aspirations into reality.",
        personality: "Creative, thoughtful, and curious.",
        hobbies: "Photography, writing, music, and exploring.",
        talents: "Creative writing, public speaking, problem-solving, and artistic expression.",
        motto: "To live is to question, to learn is to evolve, and to grow is to understand that we are never truly finished becoming."
    },

    2: {
        name: "Le Andrea Jurado",
        role: "02 / THE CREATIVE",
        tagline: "Always finding beauty in ideas.",
        photo: "member2.jpg",
        bio: "She is someone who enjoys exploring creativity and finding inspiration in the little things. She loves playing games, reading, cooking, and experimenting with different creative activities such as photography, graphic design, and video editing. She values quiet moments, new experiences, and opportunities to learn something different. With a curious mind and an eye for possibilities, she believes that even the simplest ideas can turn into something beautiful.",
        personality: "Quiet, thoughtful, creative, and easygoing.",
        hobbies: "Playing online games, reading, cooking, photography, and editing videos.",
        talents: "Video editing, graphic design, creativity, and organizing.",
        motto: "I came, I saw, I forgot what I was doing."
    },

    3: {
        name: "Rena Gantia",
        role: "03 / THE PLANNER",
        tagline: "A little structure goes a long way.",
        photo: "member3.jpg",
        bio: "An adventurous and curious individual, she enjoys exploring new experiences and learning from every opportunity. Open-minded and eager to grow, she brings fresh perspectives, spontaneity, and a sense of discovery to the group. Her willingness to embrace the unfamiliar makes her a reminder that growth begins beyond one's comfort zone.",
        personality: "Organized, dependable, and observant.",
        hobbies: "Planning, learning, and exploring new interests.",
        talents: "Drawing and Video editing",
        motto: "Let's go with the flow."
    },

    4: {
        name: "Sweet Aliyah Hermosada",
        role: "04 / THE EXPLORER",
        tagline: "Always ready for something new.",
        photo: "member4.jpg",
        bio: "She enjoys discovering new things, exploring different interests, and learning from every experience. Her curiosity and openness to new opportunities bring fresh perspectives and a spirit of adventure to the group.",
        personality: "Adventurous, energetic, and open-minded.",
        hobbies: "Taking pictures, video editing, listening to music, arts.",
        talents: "Dancing and Sketching",
        motto: "I may not know what I'm doing sometimes, but I'll figure it out eventually."

    },

    5: {
        name: "Trisha Marie Jamero",
        role: "05 / THE INSPIRED",
        tagline: "Turning inspiration into expression.",
        photo: "member5.jpg",
        bio: "The fun-loving and laid-back member of the group! As a first-year IT student, she enjoys playing mobile games and admits to being a last-minute reviewer. She brings humor, spontaneity, and a playful energy that makes every group experience more memorable.",
        personality: "High pride, get annoyed easily when someone teases me too much, I don't like dealing with two-faced people, but friendly and approachable to those who treat me genuinely.",
        hobbies: "Playing online games, eating, voice acting and doing nothing ",
        talents: "Overthinker and Sketching",
        motto: "Add her favorite quote or personal motto."
    },

    6: {
        name: "Khem Legarto",
        role: "06 / THE FREE SPIRIT",
        tagline: "Different by nature, unforgettable by choice.",
        photo: "member6.jpg",
        bio: "I am a mix of shy and talkative. Around new people I'm quiet and reserved. Once I'm with people I'm comfortable with, I open up, talk a lot and show my real self.",
        personality: "Independent, cheerful, and spontaneous.",
        hobbies: "Add her hobbies and interests here.",
        talents: "Drawing and Gaming",
        motto: "‎I may be figuring it out, but I'm never stopping ‎"
    }

};


/* ================================= */
/* DISPLAY SELECTED MEMBER */
/* ================================= */

const profileName = document.querySelector("#profile-name");

if (profileName) {

    const params = new URLSearchParams(window.location.search);
    const memberNumber = params.get("member");

    const member = members[memberNumber];

    if (member) {

        document.title = member.name + " | The Girl Group";

        document.querySelector("#profile-photo").src = member.photo;
        document.querySelector("#profile-photo").alt = member.name;

        document.querySelector("#profile-number").textContent =
            String(memberNumber).padStart(2, "0") + " / SIX";

        document.querySelector("#profile-role").textContent = member.role;
        document.querySelector("#profile-name").textContent = member.name;
        document.querySelector("#profile-tagline").textContent = member.tagline;
        document.querySelector("#profile-bio").textContent = member.bio;

        document.querySelector("#profile-personality").textContent =
            member.personality;

        document.querySelector("#profile-hobbies").textContent =
            member.hobbies;

        document.querySelector("#profile-talents").textContent =
            member.talents;

        document.querySelector("#profile-motto").textContent =
            member.motto;

    } else {

        document.querySelector("#profile-role").textContent =
            "A LITTLE LOST IN THE UNIVERSE";

        document.querySelector("#profile-name").textContent =
            "Member Not Found";

        document.querySelector("#profile-tagline").textContent =
            "Looks like this star is missing.";

        document.querySelector("#profile-bio").textContent =
            "Please return to our members section and choose a profile.";

        document.querySelector(".profile-details").style.display = "none";

        document.querySelector(".profile-back-btn").textContent =
            "Return to Our Members";

    }

}

/* ================================= */
/* MESSAGE FORM */
/* ================================= */

const messageForm = document.querySelector("#message-form");
const formStatus = document.querySelector("#form-status");

if (messageForm && formStatus) {

    messageForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.querySelector("#form-name").value.trim();

        formStatus.textContent =
            "Thank you, " + name + "! Your message has been sent to the stars.";

        messageForm.reset();

    });

}