(() => {
  const p = window.PROFILE || {};
  const $ = (id) => document.getElementById(id);
  const safe = (value, fallback = "") => value || fallback;
  const setText = (id, value) => { if ($(id)) $(id).textContent = value; };

  document.title = `${safe(p.displayName, "Profile")} — ${safe(p.siteName, "Personal Space")}`;
  setText("siteWordmark", `✦ ${safe(p.siteName, "PERSONAL SPACE")}`);
  setText("displayName", safe(p.displayName, "Your name"));
  setText("handle", safe(p.handle, "@username"));
  setText("role", safe(p.role));
  setText("bio", safe(p.bio));
  setText("locationText", safe(p.location, "Earth"));
  setText("viewCount", safe(p.visits, "—"));
  setText("likeCount", safe(p.likes, "—"));
  setText("footerName", safe(p.displayName, "You"));
  setText("year", new Date().getFullYear());
  $("avatar").src = safe(p.avatar, "assets/images/avatar-placeholder.svg");
  $("contactLink").href = safe(p.contactUrl, "https://github.com/");
  if (p.banner) $("coverImage").style.backgroundImage = `url("${p.banner}")`;

  const render = (id, items, template) => {
    const node = $(id);
    if (!node) return;
    node.innerHTML = (items || []).map(template).join("");
  };
  render("badges", p.badges, item => `<span class="badge">${item}</span>`);
  render("communities", p.communities, item => `<a class="community-card" href="${item.url || "#"}" ${item.url && item.url !== "#" ? 'target="_blank" rel="noreferrer"' : ""}><span class="community-icon">${item.icon || "✦"}</span><span class="community-copy"><h3>${item.name}</h3><p>${item.description || ""}</p></span><span class="community-tag">${item.tag || "COMMUNITY"}</span></a>`);
  render("setup", p.setup, item => `<div class="setup-item"><span class="setup-label">${item[0]}</span><span class="setup-value">${item[1]}</span></div>`);
  render("projects", p.projects, item => `<a class="project-card" href="${item.url || "#"}" target="_blank" rel="noreferrer"><div class="project-top"><span class="project-symbol">${item.symbol || "◇"}</span><span class="project-arrow">↗</span></div><h3>${item.name}</h3><p>${item.description || ""}</p><span class="project-type">${item.type || "PROJECT"}</span></a>`);
  render("socials", p.socials, item => `<a class="social-link" href="${item.url}" target="_blank" rel="noreferrer"><span class="social-icon">${item.label || "↗"}</span>${item.name}</a>`);

  const audio = $("audioPlayer");
  const toggle = $("musicToggle");
  const track = p.music || {};
  setText("trackTitle", track.title || "Nothing playing");
  setText("trackArtist", track.artist || "Add a track in js/config.js");
  if (track.file) audio.src = track.file;
  else { toggle.disabled = true; toggle.style.opacity = ".4"; }

  const play = async () => {
    if (!audio.src) return;
    try { await audio.play(); toggle.textContent = "Ⅱ"; setText("musicState", "NOW PLAYING"); }
    catch { setText("musicState", "PLAYBACK UNAVAILABLE"); }
  };
  toggle.addEventListener("click", () => {
    if (audio.paused) play();
    else { audio.pause(); toggle.textContent = "▶"; setText("musicState", "PAUSED"); }
  });
  audio.addEventListener("ended", () => { toggle.textContent = "▶"; setText("musicState", "PLAYER IDLE"); });

  const enter = async (withMusic) => {
    $("enterScreen").classList.add("leaving");
    $("pageShell").classList.add("visible");
    $("pageShell").setAttribute("aria-hidden", "false");
    if (withMusic && track.file) await play();
  };
  $("enterButton").addEventListener("click", () => enter(true));
  $("enterSilent").addEventListener("click", () => enter(false));
})();
