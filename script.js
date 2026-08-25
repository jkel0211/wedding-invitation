(() => {
  const cfg = window.WEDDING_CONFIG;

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = $(id);
    if (el) el.textContent = value ?? "";
  };

  // Populate text from one config file.
  setText("heroName1", cfg.couple.person1);
  setText("heroName2", cfg.couple.person2);
  setText("introName1", cfg.couple.person1Full);
  setText("introName2", cfg.couple.person2Full);
  setText("openingLine", cfg.invitation.openingLine);
  setText("introHeadline", cfg.invitation.headline);
  setText("introText", cfg.invitation.intro);

  setText("dateDisplay", cfg.event.dateDisplay);
  setText("timeDisplay", cfg.event.timeDisplay);
  setText("ceremonyVenue", cfg.event.ceremonyVenue);
  setText("ceremonyAddress", cfg.event.ceremonyAddress);
  setText("ceremonyTime", cfg.event.timeDisplay);
  setText("receptionVenue", cfg.event.receptionVenue);
  setText("receptionAddress", cfg.event.receptionAddress);

  const ceremonyMapsLink = $("ceremonyMapsLink");
  const receptionMapsLink = $("receptionMapsLink");
  if (ceremonyMapsLink) ceremonyMapsLink.href = cfg.event.ceremonyMapsUrl || cfg.event.mapsUrl || "#";
  if (receptionMapsLink) receptionMapsLink.href = cfg.event.receptionMapsUrl || cfg.event.mapsUrl || "#";

  setText("storyHeading", cfg.story.heading);
  document.getElementById("storyBody").innerHTML = cfg.story.body;

  setText("attireHeading", cfg.attire.heading);
  setText("attirePrimary", cfg.attire.primary);
  setText("attireNotes", cfg.attire.notes);
  setText("attireAvoid", cfg.attire.avoid);

  setText("giftsHeading", cfg.gifts.heading);
  setText("giftsBody", cfg.gifts.body);
  setText("rsvpDeadline", cfg.event.rsvpDeadline);
  setText("hashtag", cfg.social.hashtag);

  setText("footerName1", cfg.couple.person1Full.split(" ")[0] || cfg.couple.person1);
  setText("footerName2", cfg.couple.person2Full.split(" ")[0] || cfg.couple.person2);

  // Entourage.
  $("entourageGrid").innerHTML = cfg.entourage.map(item => `
    <article class="entourage-item">
      <h3>${escapeHtml(item.role)}</h3>
      <p>${escapeHtml(item.names)}</p>
    </article>
  `).join("");

  // Reminders.
  $("reminders").innerHTML = cfg.reminders.map((item, i) => `
    <div class="reminder"><strong>${String(i + 1).padStart(2, "0")}</strong> &nbsp; ${escapeHtml(item)}</div>
  `).join("");

  // Seats.
  const seatSelect = $("seatCount");
  for (let i = 1; i <= cfg.rsvp.maxSeats; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${i} seat${i > 1 ? "s" : ""}`;
    seatSelect.appendChild(opt);
  }

  // Opening interaction.
  const weddingMusic = $("weddingMusic");
  const musicToggle = $("musicToggle");

  function updateMusicButton() {
    if (!weddingMusic || !musicToggle) return;

    if (weddingMusic.paused) {
      musicToggle.textContent = "♪";
      musicToggle.classList.add("paused");
      musicToggle.setAttribute("aria-label", "Play background music");
      musicToggle.title = "Play music";
    } else {
      musicToggle.textContent = "♫";
      musicToggle.classList.remove("paused");
      musicToggle.setAttribute("aria-label", "Pause background music");
      musicToggle.title = "Pause music";
    }
  }

  $("openInvitation").addEventListener("click", async () => {
    document.body.classList.remove("locked");
    $("invitationContent").classList.add("open");

    if (musicToggle) {
      musicToggle.classList.add("visible");
    }

    // Starting audio from a direct user click gives browsers the best chance
    // to allow playback without blocking it.
    if (weddingMusic) {
      weddingMusic.volume = 0.35;
      try {
        await weddingMusic.play();
      } catch (error) {
        console.warn("Background music could not autoplay:", error);
      }
      updateMusicButton();
    }

    setTimeout(() => {
      document.querySelector(".intro-section").scrollIntoView({ behavior: "smooth" });
    }, 150);
  });

  if (musicToggle && weddingMusic) {
    musicToggle.addEventListener("click", async () => {
      if (weddingMusic.paused) {
        try {
          await weddingMusic.play();
        } catch (error) {
          console.warn("Music playback was blocked:", error);
        }
      } else {
        weddingMusic.pause();
      }
      updateMusicButton();
    });

    weddingMusic.addEventListener("play", updateMusicButton);
    weddingMusic.addEventListener("pause", updateMusicButton);
  }

  // Reveal animation.
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Countdown.
  function updateCountdown() {
    const target = new Date(cfg.event.dateISO).getTime();
    const now = Date.now();
    const distance = target - now;

    if (!Number.isFinite(target) || distance <= 0) {
      setText("days", "00");
      setText("hours", "00");
      setText("minutes", "00");
      setText("seconds", "00");
      return;
    }

    const d = Math.floor(distance / 86400000);
    const h = Math.floor((distance % 86400000) / 3600000);
    const m = Math.floor((distance % 3600000) / 60000);
    const s = Math.floor((distance % 60000) / 1000);

    setText("days", String(d).padStart(2, "0"));
    setText("hours", String(h).padStart(2, "0"));
    setText("minutes", String(m).padStart(2, "0"));
    setText("seconds", String(s).padStart(2, "0"));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Attendance-dependent fields.
  const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
  const attendingFields = $("attendingFields");

  attendanceRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      const yes = document.querySelector('input[name="attendance"]:checked')?.value === "Yes";
      attendingFields.style.display = yes ? "block" : "none";
      seatSelect.required = yes;
    });
  });


  // RSVP thank-you confirmation.
  const thankYouModal = $("thankYouModal");
  const thankYouMessage = $("thankYouMessage");
  const closeThankYou = $("closeThankYou");
  const rsvpForm = $("rsvpForm");
  const rsvpSubmittedState = $("rsvpSubmittedState");
  const submittedMessage = $("submittedMessage");
  const rsvpShell = $("rsvpShell");

  function showRsvpSubmitted(attendance) {
    if (rsvpShell) {
      rsvpShell.classList.add("is-submitted");
    }

    if (rsvpForm) {
      rsvpForm.setAttribute("aria-hidden", "true");
    }

    if (rsvpSubmittedState) {
      rsvpSubmittedState.hidden = false;
      rsvpSubmittedState.setAttribute("aria-hidden", "false");
    }

    if (submittedMessage) {
      submittedMessage.textContent = attendance === "Yes"
        ? "Your RSVP has been recorded. We’re so happy you’ll be celebrating with us and we can’t wait to see you on our special day! ❤️"
        : "Your response has been recorded. Thank you for letting us know. We’ll miss celebrating with you, but we truly appreciate your response. ❤️";
    }
  }

  function showThankYou(attendance) {
    if (!thankYouModal) return;

    if (attendance === "Yes") {
      thankYouMessage.textContent =
        "Your RSVP has been recorded. We’re so happy you’ll be celebrating with us and we can’t wait to see you on our special day! ❤️";
    } else {
      thankYouMessage.textContent =
        "Your response has been recorded. Thank you for letting us know. We’ll miss celebrating with you, but we truly appreciate your response. ❤️";
    }

    showRsvpSubmitted(attendance);
    thankYouModal.classList.add("visible");
    thankYouModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (closeThankYou) {
      setTimeout(() => closeThankYou.focus(), 150);
    }
  }

  function hideThankYou() {
    if (!thankYouModal) return;
    thankYouModal.classList.remove("visible");
    thankYouModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  if (closeThankYou) {
    closeThankYou.addEventListener("click", hideThankYou);
  }

  if (thankYouModal) {
    thankYouModal.addEventListener("click", (event) => {
      if (
        event.target === thankYouModal ||
        event.target.classList.contains("thank-you-backdrop")
      ) {
        hideThankYou();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && thankYouModal?.classList.contains("visible")) {
      hideThankYou();
    }
  });

  // RSVP submit.
  $("rsvpForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const status = $("formStatus");
    const button = $("submitRsvp");
    const attendance = document.querySelector('input[name="attendance"]:checked')?.value;

    const payload = {
      guestName: $("guestName").value.trim(),
      attendance,
      seatCount: attendance === "Yes" ? $("seatCount").value : "0",
      companions: attendance === "Yes" ? $("companions").value.trim() : "",
      contact: $("contact").value.trim(),
      message: $("message").value.trim(),
      submittedAt: new Date().toISOString()
    };

    const endpoint = cfg.rsvp.endpoint;

    function completeRsvpSubmission() {
      status.textContent = attendance === "Yes"
        ? cfg.rsvp.successMessage
        : cfg.rsvp.declineMessage;

      showRsvpSubmitted(attendance);
      $("rsvpForm").reset();
      attendingFields.style.display = "block";
      seatSelect.required = true;
    }

    // Show the thank-you state immediately so the form collapses right away.
    button.disabled = true;
    completeRsvpSubmission();

    // Demo mode until the Google Apps Script URL is configured.
    if (!endpoint || endpoint.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT")) {
      const demoRows = JSON.parse(localStorage.getItem("weddingRsvpDemo") || "[]");
      demoRows.push(payload);
      localStorage.setItem("weddingRsvpDemo", JSON.stringify(demoRows));
      return;
    }

    try {
      // text/plain avoids a browser CORS preflight with Apps Script.
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const result = await response.json().catch(() => ({ ok: true }));
      if (result.ok === false) throw new Error(result.error || "Submission failed");
    } catch (error) {
      console.error(error);
      status.textContent =
        "Your RSVP could not be submitted. Please try again or contact the couple directly.";
    } finally {
      button.disabled = false;
    }
  });

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
