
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
        bio: "Write a short introduction about this member. Share a little about her story and the things she enjoys.",
        personality: "Quiet, thoughtful, creative, and easygoing.",
        hobbies: "Playing online games, reading, cooking, photography, and editing videos.",
        talents: "Video editing, graphic design, creativity, and organizing.",
        motto: "I came, I saw, I forgot what I was doing."
    },

    3: {
        name: "Member Three",
        role: "03 / THE PLANNER",
        tagline: "A little structure goes a long way.",
        photo: "images/member-3.jpg",
        bio: "Write a short introduction about this member. Describe her personality and what she brings to the group.",
        personality: "Organized, dependable, and observant.",
        hobbies: "Planning, learning, and exploring new interests.",
        talents: "Add her talents and skills here.",
        motto: "Add her favorite quote or personal motto."
    },

    4: {
        name: "Member Four",
        role: "04 / THE EXPLORER",
        tagline: "Always ready for something new.",
        photo: "images/member-4.jpg",
        bio: "Write a short introduction about this member. Share her interests, experiences, and what makes her special.",
        personality: "Adventurous, energetic, and open-minded.",
        hobbies: "Traveling, discovering, and trying new things.",
        talents: "Add her talents and skills here.",
        motto: "Add her favorite quote or personal motto."
    },

    5: {
        name: "Member Five",
        role: "05 / THE INSPIRED",
        tagline: "Turning inspiration into expression.",
        photo: "images/member-5.jpg",
        bio: "Write a short introduction about this member. Include her story and the things she loves doing.",
        personality: "Passionate, expressive, and enthusiastic.",
        hobbies: "Music, art, writing, and entertainment.",
        talents: "Add her talents and skills here.",
        motto: "Add her favorite quote or personal motto."
    },

    6: {
        name: "Member Six",
        role: "06 / THE FREE SPIRIT",
        tagline: "Different by nature, unforgettable by choice.",
        photo: "images/member-6.jpg",
        bio: "Write a short introduction about this member. Highlight her personality and what makes her different.",
        personality: "Independent, cheerful, and spontaneous.",
        hobbies: "Add her hobbies and interests here.",
        talents: "Add her talents and skills here.",
        motto: "Add her favorite quote or personal motto."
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