(() => {
  const site = window.SITE;
  const $ = (id) => document.getElementById(id);
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const link = (text, url) => {
    const a = el("a", text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  };

  if (site.fadeIn) $("main").classList.add("fade");
  for (const key of ["name", "subtitle", "status", "bio"]) $(key).textContent = site[key];

  const avatar = $("avatar");
  const fallback = () => avatar.replaceWith("出"); // shown if the image is missing
  avatar.addEventListener("error", fallback);
  if (avatar.complete && !avatar.naturalWidth) fallback();
  avatar.src = site.avatar;

  $("aboutText").append(...site.about.map((text) => el("p", text)));

  const row = ({ name, description, url, tech }) => {
    const li = el("li");
    const head = el("div", "", "row-head");
    head.append(el("h3", name));
    if (url) {
      const a = link(tech ? "GitHub" : "Visit", url);
      a.setAttribute("aria-label", `${name} on ${tech ? "GitHub" : "the web"}`);
      head.append(a);
    }
    li.append(head, el("p", description));
    if (tech && tech.length) li.append(el("p", tech.join(", "), "tech"));
    return li;
  };
  $("friendList").append(...site.friends.map(row));
  if (!site.friends.length) $("friendList").append(el("li", "Nobody listed yet. Friends and communities will go here."));
  $("projectList").append(...site.projects.map(row));

  for (const [label, value] of Object.entries(site.setup)) {
    const pair = el("div");
    pair.append(el("dt", label), el("dd", value));
    $("specs").append(pair);
  }

  for (const { name, url } of site.socials) {
    if (!url) continue;
    const li = el("li");
    li.append(link(name, url));
    $("socialList").append(li);
  }

  // Music: nothing loads or plays until the visitor presses Play.
  if (!site.music.file) return;
  const audio = $("audio"), play = $("play"), seek = $("seek"), volume = $("volume");
  $("player").hidden = false;
  $("track").textContent = site.music.title || "Untitled";
  audio.src = site.music.file;
  audio.volume = Number(volume.value);
  const failed = () => { $("track").textContent = "This track couldn’t be played"; };

  play.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(failed);
    else audio.pause();
  });
  audio.addEventListener("play", () => { play.textContent = "Pause"; });
  audio.addEventListener("pause", () => { play.textContent = "Play"; });
  audio.addEventListener("error", failed);
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
  });
  seek.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  });
  volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
})();
