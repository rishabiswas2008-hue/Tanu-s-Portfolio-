/* ==========================================
   TANUJA ROY — FINAL PORTFOLIO JAVASCRIPT
========================================== */


/* ==========================================
   BOOT SCREEN
========================================== */

const bootScreen = document.getElementById("bootScreen");
const enterBtn = document.getElementById("enterBtn");

document.body.style.overflow = "hidden";

if (enterBtn && bootScreen) {

  enterBtn.addEventListener("click", () => {

    bootScreen.classList.add("hidden");

    document.body.style.overflow = "auto";

  });

}


/* ==========================================
   MOBILE MENU
========================================== */

const menuButton =
  document.getElementById("menuButton");

const navbar =
  document.querySelector(".navbar");

if (menuButton && navbar) {

  menuButton.addEventListener("click", () => {

    navbar.classList.toggle("open");

  });

}


document.querySelectorAll("#navigation a").forEach(link => {

  link.addEventListener("click", () => {

    if (navbar) {
      navbar.classList.remove("open");
    }

  });

});


/* ==========================================
   CINNAMON ROLL MASCOT
========================================== */

const mascot =
  document.getElementById("mascot");

const mascotBody =
  document.querySelector(".mascot-body");

const mascotBubble =
  document.querySelector(".mascot-bubble");


let mascotX = 20;
let mascotY = window.innerHeight - 160;

let lastScroll = 0;


function updateMascot() {

  if (!mascot) {
    return;
  }

  const scrollPosition =
    window.scrollY;

  const scrollDifference =
    scrollPosition - lastScroll;

  lastScroll = scrollPosition;


  mascotY -=
    scrollDifference * 0.15;


  mascotY =
    Math.max(
      90,
      Math.min(
        window.innerHeight - 110,
        mascotY
      )
    );


  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;


  const progress =
    pageHeight > 0
      ? scrollPosition / pageHeight
      : 0;


  mascotX =
    20 +
    progress *
    Math.max(
      0,
      window.innerWidth - 120
    );


  const defaultY =
    window.innerHeight - 160;


  mascot.style.transform =
    `translate(
      ${mascotX}px,
      ${mascotY - defaultY}px
    )`;

}


window.addEventListener(
  "scroll",
  updateMascot,
  { passive: true }
);


window.addEventListener(
  "resize",
  () => {

    mascotY =
      Math.max(
        90,
        Math.min(
          window.innerHeight - 110,
          mascotY
        )
      );

    updateMascot();

  }
);


/* ==========================================
   MASCOT CLICK MESSAGE
========================================== */

if (mascotBody && mascotBubble) {

  mascotBody.addEventListener("click", () => {

    const messages = [

      "hello! ♡",

      "keep exploring ✦",

      "you found me!",

      "loading cuteness...",

      "Tanuja is still learning ♡",

      "psst... try the secret command!",

      "🍰 baking energy detected",

      "creative mode: ON"

    ];


    const randomMessage =
      messages[
        Math.floor(
          Math.random() * messages.length
        )
      ];


    mascotBubble.textContent =
      randomMessage;


    mascotBubble.style.opacity =
      "1";

    mascotBubble.style.transform =
      "translateY(0)";


    clearTimeout(
      mascotBody._bubbleTimer
    );


    mascotBody._bubbleTimer =
      setTimeout(() => {

        mascotBubble.style.opacity =
          "0";

        mascotBubble.style.transform =
          "translateY(8px)";

      }, 2200);

  });

}


/* ==========================================
   TERMINAL / SHELL
========================================== */

const shellInput =
  document.getElementById("shellInput");

const shellOutput =
  document.getElementById("shellOutput");


const commands = {

  help: `
    <p class="green">AVAILABLE COMMANDS:</p>
    <p>about — learn about Tanuja</p>
    <p>skills — view capabilities</p>
    <p>status — current learning status</p>
    <p>project — open Recipe Companion</p>
    <p>secret — ???</p>
    <p>clear — clear terminal</p>
  `,


  about: `
    <p class="green">IDENTITY FOUND</p>
    <p>Tanuja Roy</p>
    <p>2nd year B.Sc. Computer Science student.</p>
    <p>Aspiring website designer.</p>
  `,


  skills: `
    <p class="green">SKILL DATABASE</p>
    <p>HTML</p>
    <p>CSS</p>
    <p>Web Design</p>
    <p>Creative Design</p>
    <p>Drawing</p>
    <p>Editing</p>
    <p>Problem Solving</p>
    <p>Learning / Exploring</p>
  `,


  status: `
    <p class="green">STATUS: ONLINE</p>
    <p>mode: LEARNING & BUILDING</p>
    <p>focus: WEB DESIGN</p>
    <p>curiosity: HIGH</p>
    <p>coffee requirement: PROBABLY</p>
  `,


  project: `
    <p class="green">PROJECT FOUND</p>
    <p>Recipe Companion</p>
    <p>Opening live project...</p>
  `,


  secret: `
    <p class="green">SECRET FOUND ✦</p>
    <p>🍥 the cinnamon roll approves of your curiosity.</p>
    <p>♡ keep exploring.</p>
  `

};


if (shellInput && shellOutput) {

  shellInput.addEventListener(
    "keydown",
    event => {

      if (event.key !== "Enter") {
        return;
      }


      const command =
        shellInput.value
          .trim()
          .toLowerCase();


      if (!command) {
        return;
      }


      /* Show typed command */

      const commandLine =
        document.createElement("p");

      commandLine.textContent =
        `> ${command}`;

      shellOutput.appendChild(
        commandLine
      );


      /* CLEAR */

      if (command === "clear") {

        shellOutput.innerHTML = "";

        shellInput.value = "";

        return;

      }


      /* PROJECT */

      if (command === "project") {

        const output =
          document.createElement("div");

        output.innerHTML =
          commands.project;

        shellOutput.appendChild(
          output
        );


        setTimeout(() => {

          window.open(
            "https://chef-steel.vercel.app/",
            "_blank"
          );

        }, 700);

      }


      /* SECRET */

      else if (command === "secret") {

        const output =
          document.createElement("div");

        output.innerHTML =
          commands.secret;

        shellOutput.appendChild(
          output
        );


        if (mascotBody) {

          mascotBody.animate(

            [
              {
                transform:
                  "scale(1) rotate(0deg)"
              },

              {
                transform:
                  "scale(1.25) rotate(15deg)"
              },

              {
                transform:
                  "scale(1) rotate(-10deg)"
              },

              {
                transform:
                  "scale(1) rotate(0deg)"
              }
            ],

            {
              duration: 700
            }

          );

        }

      }


      /* NORMAL COMMANDS */

      else if (commands[command]) {

        const output =
          document.createElement("div");

        output.innerHTML =
          commands[command];

        shellOutput.appendChild(
          output
        );

      }


      /* UNKNOWN COMMAND */

      else {

        const output =
          document.createElement("p");

        output.textContent =
          `command not found: ${command}`;

        output.style.color =
          "#e77da9";

        shellOutput.appendChild(
          output
        );

      }


      shellInput.value = "";

      shellOutput.scrollTop =
        shellOutput.scrollHeight;

    }
  );

}


/* ==========================================
   CONTACT FORM
========================================== */

const contactForm =
  document.getElementById("contactForm");


if (contactForm) {

  contactForm.addEventListener(
    "submit",
    event => {

      event.preventDefault();


      const name =
        document
          .getElementById("visitorName")
          .value
          .trim();


      const email =
        document
          .getElementById("visitorEmail")
          .value
          .trim();


      const message =
        document
          .getElementById("visitorMessage")
          .value
          .trim();


      const subject =
        encodeURIComponent(
          `Portfolio message from ${name}`
        );


      const body =
        encodeURIComponent(
          `Name: ${name}\n\n` +
          `Email: ${email}\n\n` +
          `Message:\n${message}`
        );


      window.location.href =
        `mailto:tanujaroy528@gmail.com` +
        `?subject=${subject}` +
        `&body=${body}`;

    }
  );

}


/* ==========================================
   REVEAL ANIMATIONS
========================================== */

const revealElements =
  document.querySelectorAll(
    `
    .section-header,
    .profile-card,
    .photo-card,
    .creative-card,
    .timeline-item,
    .skills-window,
    .skill-stickers,
    .project-card,
    .project-shell,
    .contact-grid
    `
  );


const observer =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "visible"
          );

        }

      });

    },

    {
      threshold: 0.12
    }

  );


revealElements.forEach(element => {

  observer.observe(element);

});


/* ==========================================
   RANDOM DESKTOP SPARKLES
========================================== */

document.addEventListener(
  "pointermove",
  event => {

    if (window.innerWidth < 900) {
      return;
    }


    if (Math.random() > 0.04) {
      return;
    }


    const sparkle =
      document.createElement("span");


    sparkle.textContent =
      Math.random() > 0.5
        ? "✦"
        : "♡";


    sparkle.style.position =
      "fixed";


    sparkle.style.left =
      `${event.clientX}px`;


    sparkle.style.top =
      `${event.clientY}px`;


    sparkle.style.pointerEvents =
      "none";


    sparkle.style.zIndex =
      "95";


    sparkle.style.color =
      Math.random() > 0.5
        ? "#f28bb8"
        : "#54c7d4";


    sparkle.style.fontSize =
      "13px";


    sparkle.style.transition =
      "all .7s ease";


    document.body.appendChild(
      sparkle
    );


    requestAnimationFrame(() => {

      sparkle.style.transform =
        `translate(
          ${(Math.random() - 0.5) * 25}px,
          -25px
        ) rotate(30deg)`;


      sparkle.style.opacity =
        "0";

    });


    setTimeout(() => {

      sparkle.remove();

    }, 750);

  }
);
