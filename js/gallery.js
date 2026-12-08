const CONFIG = {
  jsonUrl: "assets/data/gallery.json",
  thumbsDir: "assets/pic/thumbs/",
  fullDir: "assets/pic/gallery/"
};

const tagsContainer = document.getElementById("gallery-tags");
const resetBtn = document.getElementById("gallery-reset");
const gridEl = document.getElementById("gallery-grid");
const emptyEl = document.getElementById("gallery-empty");
const cardTemplate = document.getElementById("gallery-card-template");

const lightbox = document.getElementById("gallery-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

lightboxClose.addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

let allItems = [];
const selectedTags = new Set();

function getUniqueTags(items) {
  const tagSet = new Set();
  for (const item of items) {
    if (!Array.isArray(item.tags)) continue;
    for (const tag of item.tags) {
      if (typeof tag === "string" && tag.trim()) {
        tagSet.add(tag.trim());
      }
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b, "ru"));
}

function renderTagButtons(tags) {
  tagsContainer.textContent = "";

  for (const tag of tags) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-tag-btn";
    btn.textContent = tag;
    btn.dataset.tag = tag;
    btn.setAttribute("aria-pressed", "false");

    btn.addEventListener("click", () => {
      if (selectedTags.has(tag)) {
        selectedTags.delete(tag);
        btn.setAttribute("aria-pressed", "false");
      } else {
        selectedTags.add(tag);
        btn.setAttribute("aria-pressed", "true");
      }
      updateView();
    });

    tagsContainer.appendChild(btn);
  }
}

function matchesSelectedTags(item) {
  if (selectedTags.size === 0) return true;
  const itemTags = Array.isArray(item.tags) ? item.tags : [];
  // Режим «И»: карточка должна содержать все выбранные метки
  for (const activeTag of selectedTags) {
    if (!itemTags.includes(activeTag)) return false;
  }
  return true;
}

function renderCards(items) {
  gridEl.textContent = "";

  for (const item of items) {
    const clone = cardTemplate.content.cloneNode(true);
    const img = clone.querySelector(".gallery-card__img");
    const nameEl = clone.querySelector(".gallery-card__name");
    const tagListEl = clone.querySelector(".gallery-card__tags");
    const mediaEl = clone.querySelector(".gallery-card__media");
    const fullImg = clone.querySelector(".gallery-card__preview-full");

    const fileName = item.file || "";
    const thumbName = item.thumb || fileName;
    const thumbSrc = `${CONFIG.thumbsDir}${encodeURIComponent(thumbName)}`;
    const fullSrc = `${CONFIG.fullDir}${encodeURIComponent(fileName)}`;

    img.src = thumbSrc;
    img.alt = fileName;
    nameEl.textContent = fileName;

    fullImg.alt = "";
    mediaEl.addEventListener("mouseenter", () => {
      if (!fullImg.src) {
        fullImg.src = thumbSrc;
      }
      positionHoverPreview(mediaEl, fullImg);
    });

    mediaEl.addEventListener("click", () => {
      lightboxImg.src = fullSrc;
      lightboxImg.alt = fileName;
      lightboxCaption.textContent = fileName;
      lightbox.showModal();
    });

    const itemTags = Array.isArray(item.tags) ? item.tags : [];
    for (const tag of itemTags) {
      const li = document.createElement("li");
      li.className = "gallery-card__tag";
      li.textContent = tag;
      tagListEl.appendChild(li);
    }

    gridEl.appendChild(clone);
  }
}

function updateView() {
  const filtered = allItems.filter(matchesSelectedTags);
  resetBtn.hidden = selectedTags.size === 0;
  emptyEl.hidden = filtered.length > 0;
  renderCards(filtered);
}

resetBtn.addEventListener("click", () => {
  selectedTags.clear();
  for (const btn of tagsContainer.querySelectorAll(".gallery-tag-btn")) {
    btn.setAttribute("aria-pressed", "false");
  }
  updateView();
});

async function initGallery() {
  try {
    const response = await fetch(CONFIG.jsonUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    allItems = Array.isArray(data) ? [...data].reverse() : [];

    const uniqueTags = getUniqueTags(allItems);
    renderTagButtons(uniqueTags);
    updateView();
  } catch (err) {
    console.error("Не удалось загрузить gallery.json:", err);
    emptyEl.textContent = "Ошибка загрузки списка картинок.";
    emptyEl.hidden = false;
  }
}

function positionHoverPreview(mediaEl, fullImg) {
  const pad = 16;
  const rect = mediaEl.getBoundingClientRect();
  const toolbarRect = document.querySelector(".gallery-toolbar")?.getBoundingClientRect();

  const topLimit = toolbarRect && toolbarRect.bottom > 0
    ? Math.max(pad, toolbarRect.bottom + 8)
    : pad;
  const bottomLimit = window.innerHeight - pad;
  const availableHeight = Math.max(180, bottomLimit - topLimit);

  const previewWidth = rect.width * 1.18;
  const naturalRatio = (fullImg.naturalHeight && fullImg.naturalWidth)
    ? fullImg.naturalHeight / fullImg.naturalWidth
    : 1.2;
  const estimatedHeight = Math.min(previewWidth * naturalRatio, availableHeight);

  let centerY = rect.top + rect.height / 2;
  const halfH = estimatedHeight / 2;

  if (centerY - halfH < topLimit) {
    centerY = topLimit + halfH;
  }
  if (centerY + halfH > bottomLimit) {
    centerY = bottomLimit - halfH;
  }

  const offsetY = Math.round(centerY - (rect.top + rect.height / 2));
  fullImg.style.setProperty("--hover-y", `${offsetY}px`);
  fullImg.style.setProperty("--hover-max-h", `${Math.round(availableHeight)}px`);
}


initGallery();