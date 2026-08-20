/* ============================================================
   KOMMUNALALERT — Profile dashboard & Avatar upload module
   ============================================================ */

const ProfileModule = (() => {
  let cachedUser = null;

  function initials(user) {
    const a = (user.firstName || "?")[0] || "";
    const b = (user.lastName || "")[0] || "";
    return (a + b).toUpperCase();
  }

  function refresh() {
    return ApiService.getUserProfile().then(user => {
      cachedUser = user;
      const guestBlock = document.getElementById("profile-guest");
      const authedBlock = document.getElementById("profile-authed");
      const avatarBtn = document.getElementById("avatar-btn");

      if (!user) {
        guestBlock.classList.remove("hidden");
        authedBlock.classList.add("hidden");
        avatarBtn.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>`;
        return user;
      }

      guestBlock.classList.add("hidden");
      authedBlock.classList.remove("hidden");

      document.getElementById("profile-name-lg").textContent = `${user.firstName} ${user.lastName || ""}`.trim();
      document.getElementById("profile-email-lg").textContent = user.email || "";
      document.getElementById("profile-premium-chip").classList.toggle("hidden", !user.premium);

      // Render Avatar in Profile Menu & Header
      renderAvatarElements(user);

      // Populate edit form
      document.getElementById("edit-first-name").value = user.firstName || "";
      document.getElementById("edit-last-name").value = user.lastName || "";
      document.getElementById("edit-dob").value = user.dob || "—";
      document.getElementById("edit-email").value = user.email || "";

      PremiumModule.refreshUI(user);
      return user;
    });
  }

  function renderAvatarElements(user) {
    const avatarLg = document.getElementById("profile-avatar-lg");
    const avatarBtn = document.getElementById("avatar-btn");
    const editPreview = document.getElementById("edit-avatar-preview");

    if (user && user.avatar) {
      const imgHtml = `<img src="${user.avatar}" alt="${user.firstName}" style="width:100%;height:100%;object-fit:cover;">`;
      if (avatarLg) avatarLg.innerHTML = imgHtml;
      if (avatarBtn) avatarBtn.innerHTML = imgHtml;
      if (editPreview) editPreview.innerHTML = imgHtml;
    } else if (user) {
      const initStr = initials(user);
      const initHtml = `<span style="font-weight:800;font-size:22px;">${initStr}</span>`;
      if (avatarLg) avatarLg.innerHTML = initHtml;
      if (avatarBtn) avatarBtn.innerHTML = `<span style="font-weight:800;font-size:13px;">${initStr}</span>`;
      if (editPreview) editPreview.innerHTML = `<span style="font-weight:800;font-size:26px;">${initStr}</span>`;
    } else {
      if (avatarBtn) avatarBtn.innerHTML = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>`;
    }
  }

  // Compress image to Base64 (max 300x300) for localStorage efficiency
  function processAndSaveAvatar(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ToastModule.show("Faqat rasm fayli yuklashingiz mumkin", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        const maxDim = 300;
        let w = img.width, h = img.height;
        if (w > h) {
          if (w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
        } else {
          if (h > maxDim) { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const base64Data = canvas.toDataURL("image/jpeg", 0.85);

        // Save to user profile
        ApiService.updateUserProfile({ avatar: base64Data }).then((updatedUser) => {
          cachedUser = updatedUser;
          renderAvatarElements(updatedUser);
          ToastModule.show(t("photo_updated") + " ✓", "success");
        });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function removeAvatar() {
    ApiService.updateUserProfile({ avatar: null }).then((updatedUser) => {
      cachedUser = updatedUser;
      renderAvatarElements(updatedUser);
      ToastModule.show(t("photo_removed") + " ✓", "info");
    });
  }

  function saveProfile() {
    const patch = {
      firstName: document.getElementById("edit-first-name").value.trim(),
      lastName: document.getElementById("edit-last-name").value.trim()
    };
    if (!patch.firstName) { ToastModule.show(t("first_name"), "error"); return; }
    ApiService.updateUserProfile(patch).then(() => {
      ToastModule.show(t("save") + " ✓", "success");
      refresh();
      RouterModule.navigate("profile");
    });
  }

  function requireAuthOrPrompt() {
    if (cachedUser) return true;
    AuthModule.openAuthModal("login");
    return false;
  }

  function init() {
    document.getElementById("save-profile-btn").addEventListener("click", saveProfile);

    // Profile photo upload triggers
    const fileInput = document.getElementById("profile-avatar-input");
    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          processAndSaveAvatar(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    const uploadTriggerBtn = document.getElementById("btn-upload-photo");
    if (uploadTriggerBtn && fileInput) {
      uploadTriggerBtn.addEventListener("click", () => fileInput.click());
    }

    const uploadEditBtn = document.getElementById("btn-edit-upload-photo");
    if (uploadEditBtn && fileInput) {
      uploadEditBtn.addEventListener("click", () => fileInput.click());
    }

    const removePhotoBtn = document.getElementById("btn-remove-photo");
    if (removePhotoBtn) {
      removePhotoBtn.addEventListener("click", removeAvatar);
    }

    document.querySelectorAll("[data-open-sub]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sub = btn.getAttribute("data-open-sub");
        RouterModule.navigate(sub);
      });
    });
  }

  function getUser() { return cachedUser; }

  return { init, refresh, getUser, requireAuthOrPrompt, processAndSaveAvatar, removeAvatar };
})();
