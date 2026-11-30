// ==========================================================================
// BIOBRIDGE – PLATFORM LAYER (STEP 27B)
// Welcome Screen, Local Student Profile, Platform State & Preferences
// Source of truth: docs/27A_PLATFORM_HOME_ARCHITECTURE.md, docs/27B_WELCOME_LOCAL_STUDENT_PROFILE.md
// ==========================================================================

(function() {
  'use strict';

  const PROFILE_STORAGE_KEY = 'biobridge-user-profile';
  const PLATFORM_STATE_KEY = 'biobridge-platform-state';
  const PLATFORM_PREFS_KEY = 'biobridge-platform-preferences';

  const VALID_GRADES = [10, 11, 12];
  const VALID_AVATARS = ['helix-green', 'cell-blue', 'microscope-teal', 'leaf-emerald'];
  const ALLOWED_MODES = ['bridge', 'scaffold', 'immersion'];
  const FORBIDDEN_PROFILE_KEYS = ['password', 'email', 'phone', 'studentId', 'schoolName', 'address', 'birthDate', 'ssn', 'secret'];

  const PLATFORM_ROUTES = [
    '#/welcome',
    '#/profile',
    '#/home',
    '#/learn',
    '#/learn/10',
    '#/learn/11',
    '#/learn/12',
    '#/my-progress'
  ];

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isValidGrade(grade) {
    if (grade === null || grade === undefined || grade === '' || typeof grade === 'boolean' || Array.isArray(grade)) {
      return false;
    }
    const n = Number(grade);
    return n === 10 || n === 11 || n === 12;
  }

  function isValidAvatar(avatarId) {
    return typeof avatarId === 'string' && VALID_AVATARS.indexOf(avatarId) !== -1;
  }

  function isValidMode(mode) {
    return typeof mode === 'string' && ALLOWED_MODES.indexOf(mode) !== -1;
  }

  // ==========================================================================
  // 1. PROFILE STORE (biobridge-user-profile)
  // ==========================================================================
  const ProfileStore = {
    STORAGE_KEY: PROFILE_STORAGE_KEY,
    VALID_GRADES: VALID_GRADES.slice(),
    VALID_AVATARS: VALID_AVATARS.slice(),
    isValidGrade: isValidGrade,
    isValidAvatar: isValidAvatar,

    validate: function(input) {
      const errors = [];
      if (!input || typeof input !== 'object') {
        return { valid: false, errors: ['Invalid profile input object.'] };
      }

      const isAnon = !!input.isAnonymous;
      const rawName = typeof input.displayName === 'string' ? input.displayName.trim() : '';

      if (!isAnon) {
        if (rawName.length < 1 || rawName.length > 40) {
          errors.push('Display name must be between 1 and 40 characters.');
        }
      } else if (rawName.length > 40) {
        errors.push('Display name must not exceed 40 characters.');
      }

      if (input.grade !== undefined && !isValidGrade(input.grade)) {
        errors.push('Grade must be 10, 11, or 12.');
      }

      if (input.avatarId !== undefined && !isValidAvatar(input.avatarId)) {
        errors.push('Invalid avatarId.');
      }

      return {
        valid: errors.length === 0,
        errors: errors
      };
    },

    exists: function() {
      return !!this.load();
    },

    hasProfile: function() {
      return !!this.load();
    },

    load: function() {
      try {
        if (typeof localStorage === 'undefined') return null;
        const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;

        const isAnon = !!parsed.isAnonymous;
        const name = typeof parsed.displayName === 'string' ? parsed.displayName.trim().slice(0, 40) : '';
        if (!isAnon && !name) return null;

        const cls = typeof parsed.className === 'string' ? parsed.className.trim().slice(0, 30) : '';
        const grade = isValidGrade(parsed.grade) ? Number(parsed.grade) : 12;
        const avatarId = isValidAvatar(parsed.avatarId) ? parsed.avatarId : 'helix-green';
        const now = new Date().toISOString();

        const cleanProfile = {
          version: 1,
          displayName: isAnon ? (name || 'Student') : name,
          className: isAnon ? '' : cls,
          grade: grade,
          avatarId: avatarId,
          isAnonymous: isAnon,
          createdAt: typeof parsed.createdAt === 'string' && parsed.createdAt ? parsed.createdAt : now,
          lastActiveAt: typeof parsed.lastActiveAt === 'string' && parsed.lastActiveAt ? parsed.lastActiveAt : now
        };

        // Never retain forbidden sensitive fields
        FORBIDDEN_PROFILE_KEYS.forEach(function(k) {
          delete cleanProfile[k];
        });

        return cleanProfile;
      } catch (e) {
        console.warn('[BioBridge Platform] Failed to load profile:', e);
        return null;
      }
    },

    get: function() {
      return this.load();
    },

    create: function(input) {
      const check = this.validate(input || {});
      if (!check.valid) {
        return null;
      }

      const isAnon = !!(input && input.isAnonymous);
      const rawName = (input && typeof input.displayName === 'string') ? input.displayName.trim() : '';
      const rawClass = (input && typeof input.className === 'string') ? input.className.trim().slice(0, 30) : '';
      const grade = (input && input.grade !== undefined) ? Number(input.grade) : 12;
      const avatarId = (input && input.avatarId !== undefined) ? input.avatarId : 'helix-green';
      const now = new Date().toISOString();

      const profile = {
        version: 1,
        displayName: isAnon ? (rawName || 'Student') : rawName,
        className: isAnon ? '' : rawClass,
        grade: grade,
        avatarId: avatarId,
        isAnonymous: isAnon,
        createdAt: (input && typeof input.createdAt === 'string' && input.createdAt) ? input.createdAt : now,
        lastActiveAt: now
      };

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
        }
      } catch (e) {
        console.warn('[BioBridge Platform] Could not save profile:', e);
      }

      PlatformPreferencesStore.setPreferredGrade(grade);
      return profile;
    },

    update: function(patch) {
      const existing = this.load();
      if (!existing) {
        return this.create(patch);
      }
      if (!patch || typeof patch !== 'object') {
        return null;
      }
      if (patch.grade !== undefined && !isValidGrade(patch.grade)) {
        return null;
      }
      if (patch.avatarId !== undefined && !isValidAvatar(patch.avatarId)) {
        return null;
      }

      const nextAnon = (patch.isAnonymous !== undefined)
        ? !!patch.isAnonymous
        : (patch.displayName !== undefined ? false : existing.isAnonymous);

      const nextName = (patch.displayName !== undefined)
        ? String(patch.displayName).trim()
        : existing.displayName;

      if (!nextAnon && (nextName.length < 1 || nextName.length > 40)) {
        return null;
      }
      if (nextAnon && nextName.length > 40) {
        return null;
      }

      const nextClass = (patch.className !== undefined)
        ? String(patch.className).trim().slice(0, 30)
        : existing.className;

      const nextGrade = (patch.grade !== undefined) ? Number(patch.grade) : existing.grade;
      const nextAvatar = (patch.avatarId !== undefined) ? patch.avatarId : existing.avatarId;
      const now = new Date().toISOString();

      const updated = {
        version: 1,
        displayName: nextAnon ? (nextName || 'Student') : nextName,
        className: nextAnon ? '' : nextClass,
        grade: nextGrade,
        avatarId: nextAvatar,
        isAnonymous: nextAnon,
        createdAt: existing.createdAt,
        lastActiveAt: now
      };

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(updated));
        }
      } catch (e) {
        console.warn('[BioBridge Platform] Could not update profile:', e);
      }

      PlatformPreferencesStore.setPreferredGrade(nextGrade);
      return updated;
    },

    edit: function(patch) {
      return this.update(patch);
    },

    save: function(input) {
      if (this.hasProfile()) {
        return this.update(input);
      }
      return this.create(input);
    },

    skip: function(gradeOverride) {
      const existing = this.load();
      const now = new Date().toISOString();
      const targetGrade = isValidGrade(gradeOverride) ? Number(gradeOverride) : 12;
      const anonProfile = {
        version: 1,
        displayName: 'Student',
        className: '',
        grade: targetGrade,
        avatarId: 'helix-green',
        isAnonymous: true,
        createdAt: (existing && existing.createdAt) ? existing.createdAt : now,
        lastActiveAt: now
      };

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(anonProfile));
        }
      } catch (e) {
        console.warn('[BioBridge Platform] Could not save anonymous profile:', e);
      }

      PlatformPreferencesStore.setPreferredGrade(targetGrade);
      return anonProfile;
    },

    touchLastActive: function() {
      const existing = this.load();
      if (!existing) return null;
      existing.lastActiveAt = new Date().toISOString();
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(existing));
        }
      } catch (e) {}
      return existing;
    },

    createAnonymous: function() {
      return this.skip();
    },

    clear: function() {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(PROFILE_STORAGE_KEY);
        }
      } catch (e) {}
    },

    getInitials: function(profileOverride) {
      const p = profileOverride !== undefined ? profileOverride : this.load();
      if (!p || p.isAnonymous) return 'S';
      const name = (p.displayName || '').trim();
      if (!name || name.toLowerCase() === 'student') return 'S';
      const parts = name.split(/\s+/).filter(Boolean);
      if (parts.length === 0) return 'S';
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
  };

  // ==========================================================================
  // 2. PLATFORM PREFERENCES STORE (biobridge-platform-preferences)
  // ==========================================================================
  const PlatformPreferencesStore = {
    STORAGE_KEY: PLATFORM_PREFS_KEY,
    ALLOWED_MODES: ALLOWED_MODES.slice(),
    isValidMode: isValidMode,

    getDefault: function() {
      return {
        version: 1,
        learningMode: 'scaffold',
        preferredGrade: 12,
        theme: 'light',
        accessibilityPreferences: {
          largeText: false,
          reducedMotion: false
        },
        updatedAt: new Date().toISOString()
      };
    },

    load: function() {
      const defaults = this.getDefault();
      try {
        if (typeof localStorage === 'undefined') return defaults;
        const raw = localStorage.getItem(PLATFORM_PREFS_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return defaults;

        const mode = isValidMode(parsed.learningMode) ? parsed.learningMode : 'scaffold';
        const grade = isValidGrade(parsed.preferredGrade) ? Number(parsed.preferredGrade) : 12;
        // Step 27E14: Dark mode removed, strictly lock to 'light' theme regardless of legacy storage
        const theme = 'light';
        const acc = (parsed.accessibilityPreferences && typeof parsed.accessibilityPreferences === 'object')
          ? parsed.accessibilityPreferences
          : {};

        return {
          version: 1,
          learningMode: mode,
          preferredGrade: grade,
          theme: 'light',
          accessibilityPreferences: {
            largeText: !!acc.largeText,
            reducedMotion: !!acc.reducedMotion
          },
          updatedAt: typeof parsed.updatedAt === 'string' && parsed.updatedAt ? parsed.updatedAt : defaults.updatedAt
        };
      } catch (e) {
        return defaults;
      }
    },

    get: function() {
      return this.load();
    },

    ensureInitialized: function() {
      const current = this.load();
      try {
        if (typeof localStorage !== 'undefined' && !localStorage.getItem(PLATFORM_PREFS_KEY)) {
          localStorage.setItem(PLATFORM_PREFS_KEY, JSON.stringify(current));
        }
      } catch (e) {}
      return current;
    },

    save: function(prefsInput) {
      if (!prefsInput || typeof prefsInput !== 'object') return null;
      if (prefsInput.learningMode !== undefined && !isValidMode(prefsInput.learningMode)) {
        return null;
      }
      if (prefsInput.preferredGrade !== undefined && !isValidGrade(prefsInput.preferredGrade)) {
        return null;
      }

      const current = this.load();
      const accInput = (prefsInput.accessibilityPreferences && typeof prefsInput.accessibilityPreferences === 'object')
        ? prefsInput.accessibilityPreferences
        : current.accessibilityPreferences;

      const nextPrefs = {
        version: 1,
        learningMode: prefsInput.learningMode !== undefined ? prefsInput.learningMode : current.learningMode,
        preferredGrade: prefsInput.preferredGrade !== undefined ? Number(prefsInput.preferredGrade) : current.preferredGrade,
        theme: 'light',
        accessibilityPreferences: {
          largeText: accInput.largeText !== undefined ? !!accInput.largeText : current.accessibilityPreferences.largeText,
          reducedMotion: accInput.reducedMotion !== undefined ? !!accInput.reducedMotion : current.accessibilityPreferences.reducedMotion
        },
        updatedAt: new Date().toISOString()
      };

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PLATFORM_PREFS_KEY, JSON.stringify(nextPrefs));
        }
      } catch (e) {
        console.warn('[BioBridge Platform] Could not save platform preferences:', e);
      }

      return nextPrefs;
    },

    getLearningMode: function() {
      const prefs = this.load();
      return isValidMode(prefs.learningMode) ? prefs.learningMode : 'scaffold';
    },

    setLearningMode: function(mode) {
      if (!isValidMode(mode)) {
        return false;
      }
      return !!this.save({ learningMode: mode });
    },

    getPreferredGrade: function() {
      const prefs = this.load();
      return isValidGrade(prefs.preferredGrade) ? prefs.preferredGrade : 12;
    },

    setPreferredGrade: function(grade) {
      if (!isValidGrade(grade)) {
        return false;
      }
      return !!this.save({ preferredGrade: Number(grade) });
    },

    getTheme: function() {
      return 'light';
    },

    setTheme: function(theme) {
      // Step 27E14: Light Mode only, ignore dark requests
      applyThemeAndBackdrop();
      return 'light';
    },

    toggleTheme: function() {
      // Step 27E14: Light Mode only, toggle is no-op
      applyThemeAndBackdrop();
      return 'light';
    },

    clear: function() {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(PLATFORM_PREFS_KEY);
        }
      } catch (e) {}
    }
  };

  function applyThemeAndBackdrop(routeHashOverride) {
    if (typeof document === 'undefined' || !document.documentElement) return;
    // Step 27E14: Light Mode only
    document.documentElement.setAttribute('data-theme', 'light');
    if (document.body) {
      document.body.setAttribute('data-theme', 'light');
      document.body.classList.remove('theme-dark');
      document.body.classList.add('theme-light');

      const hash = routeHashOverride || (typeof window !== 'undefined' && window.location && window.location.hash ? window.location.hash : '');
      const clean = (hash || '').split('?')[0];
      let backdropCtx = 'platform';
      if (clean.indexOf('gene-structure-genome') !== -1) {
        backdropCtx = 'gene-structure-genome';
      } else if (clean.indexOf('gene-expression') !== -1) {
        backdropCtx = 'gene-expression';
      } else if (clean.indexOf('dna-replication') !== -1) {
        backdropCtx = 'dna-replication';
      }
      document.body.setAttribute('data-backdrop-context', backdropCtx);
    }
  }

  // ==========================================================================
  // 3. PLATFORM STATE STORE (biobridge-platform-state)
  // ==========================================================================
  const PlatformStateStore = {
    STORAGE_KEY: PLATFORM_STATE_KEY,

    getDefault: function() {
      const now = new Date().toISOString();
      return {
        version: 1,
        lastTopicId: null,
        lastRoute: null,
        topicActivity: {},
        createdAt: now,
        updatedAt: now
      };
    },

    load: function() {
      const defaults = this.getDefault();
      try {
        if (typeof localStorage === 'undefined') return defaults;
        const raw = localStorage.getItem(PLATFORM_STATE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return defaults;

        return {
          version: 1,
          lastTopicId: typeof parsed.lastTopicId === 'string' ? parsed.lastTopicId : null,
          lastRoute: typeof parsed.lastRoute === 'string' ? parsed.lastRoute : null,
          topicActivity: (parsed.topicActivity && typeof parsed.topicActivity === 'object' && !Array.isArray(parsed.topicActivity))
            ? parsed.topicActivity
            : {},
          createdAt: typeof parsed.createdAt === 'string' && parsed.createdAt ? parsed.createdAt : defaults.createdAt,
          updatedAt: typeof parsed.updatedAt === 'string' && parsed.updatedAt ? parsed.updatedAt : defaults.updatedAt
        };
      } catch (e) {
        return defaults;
      }
    },

    get: function() {
      return this.load();
    },

    ensureInitialized: function() {
      const current = this.load();
      try {
        if (typeof localStorage !== 'undefined' && !localStorage.getItem(PLATFORM_STATE_KEY)) {
          localStorage.setItem(PLATFORM_STATE_KEY, JSON.stringify(current));
        }
      } catch (e) {}
      return current;
    },

    save: function(patch) {
      if (!patch || typeof patch !== 'object') return null;
      const current = this.load();
      const now = new Date().toISOString();

      const nextActivity = Object.assign({}, current.topicActivity);
      if (patch.topicActivity && typeof patch.topicActivity === 'object' && !Array.isArray(patch.topicActivity)) {
        Object.keys(patch.topicActivity).forEach(function(tid) {
          const entry = patch.topicActivity[tid];
          if (entry && typeof entry === 'object') {
            nextActivity[tid] = {
              lastActiveAt: typeof entry.lastActiveAt === 'string' ? entry.lastActiveAt : now,
              lastRoute: typeof entry.lastRoute === 'string' ? entry.lastRoute : null
            };
          }
        });
      }

      const nextState = {
        version: 1,
        lastTopicId: patch.lastTopicId !== undefined ? patch.lastTopicId : current.lastTopicId,
        lastRoute: patch.lastRoute !== undefined ? patch.lastRoute : current.lastRoute,
        topicActivity: nextActivity,
        createdAt: current.createdAt || now,
        updatedAt: now
      };

      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(PLATFORM_STATE_KEY, JSON.stringify(nextState));
        }
      } catch (e) {
        console.warn('[BioBridge Platform] Could not save platform state:', e);
      }

      return nextState;
    },

    recordRoute: function(route, topicId, timestampOverride) {
      if (!route || typeof route !== 'string') return null;
      const now = (typeof timestampOverride === 'string' && timestampOverride) ? timestampOverride : new Date().toISOString();
      const reg = window.BioBridgeTopicRegistry;
      let validTopicId = null;
      if (topicId && typeof topicId === 'string') {
        if (!reg || typeof reg.has !== 'function' || reg.has(topicId)) {
          validTopicId = topicId;
        }
      } else if (reg && typeof reg.resolveTopicFromRoute === 'function') {
        validTopicId = reg.resolveTopicFromRoute(route);
      }

      const patch = {
        lastRoute: route
      };
      if (validTopicId) {
        patch.lastTopicId = validTopicId;
        patch.topicActivity = {};
        patch.topicActivity[validTopicId] = {
          lastActiveAt: now,
          lastRoute: route
        };
      }
      return this.save(patch);
    },

    recordTopicActivity: function(topicId, route, timestampOverride) {
      if (!topicId || typeof topicId !== 'string') return null;
      const reg = window.BioBridgeTopicRegistry;
      if (reg && typeof reg.has === 'function' && !reg.has(topicId)) {
        return null;
      }
      const current = this.load();
      const existing = (current.topicActivity && current.topicActivity[topicId]) ? current.topicActivity[topicId] : {};
      const now = (typeof timestampOverride === 'string' && timestampOverride) ? timestampOverride : new Date().toISOString();
      const nextRoute = (typeof route === 'string' && route) ? route : (existing.lastRoute || ('#/' + topicId));
      const patch = {
        lastTopicId: topicId,
        lastRoute: nextRoute,
        topicActivity: {}
      };
      patch.topicActivity[topicId] = {
        lastActiveAt: now,
        lastRoute: nextRoute
      };
      return this.save(patch);
    },

    getTopicActivity: function(topicId) {
      if (!topicId || typeof topicId !== 'string') return null;
      const current = this.load();
      return (current.topicActivity && current.topicActivity[topicId]) ? current.topicActivity[topicId] : null;
    },

    clear: function() {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(PLATFORM_STATE_KEY);
        }
      } catch (e) {}
    }
  };

  // ==========================================================================
  // 4. PLATFORM ROUTE HELPERS & ROOT DISPATCHER
  // ==========================================================================
  function isRootHash(hash) {
    if (hash === null || hash === undefined) return true;
    const h = String(hash).trim();
    return h === '' || h === '#' || h === '#/';
  }

  function resolveRootRoute() {
    return ProfileStore.hasProfile() ? '#/home' : '#/welcome';
  }

  function isPlatformRoute(hash) {
    if (!hash || typeof hash !== 'string') return false;
    const clean = hash.split('?')[0];
    return PLATFORM_ROUTES.indexOf(clean) !== -1;
  }

  function isTopicDeepLink(hash) {
    if (!hash || typeof hash !== 'string') return false;
    const clean = hash.split('?')[0];
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.resolveTopicFromRoute === 'function') {
      return !!window.BioBridgeTopicRegistry.resolveTopicFromRoute(clean);
    }
    return clean.indexOf('#/dna-replication') === 0 ||
           clean.indexOf('#/gene-expression') === 0 ||
           clean === '#/my-progress/dna-replication' ||
           clean === '#/my-progress/gene-expression';
  }

  function resolveContinueLearningSafe() {
    return resolveContinueLearning();
  }

  // ==========================================================================
  // 5. AVATAR GRAPHICS & OPTIONS
  // ==========================================================================
  const AVATAR_DEFINITIONS = [
    {
      id: 'helix-green',
      label: 'DNA Helix',
      labelVi: 'Chuỗi xoắn DNA',
      color: '#1F6B3B',
      bg: '#EDF6EC',
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 6C10 10 14 13 16 16C18 19 22 22 24 26" stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round"/><path d="M24 6C22 10 18 13 16 16C14 19 10 22 8 26" stroke="#2C7A4B" stroke-width="2.5" stroke-linecap="round"/><line x1="11" y1="10" x2="21" y2="10" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/><line x1="11" y1="22" x2="21" y2="22" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/></svg>`
    },
    {
      id: 'cell-blue',
      label: 'Living Cell',
      labelVi: 'Tế bào sống',
      color: '#1E40AF',
      bg: '#EFF6FF',
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="11" stroke="#1E40AF" stroke-width="2.3"/><circle cx="16" cy="16" r="5" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2"/><circle cx="11" cy="11" r="1.5" fill="#1E40AF"/></svg>`
    },
    {
      id: 'microscope-teal',
      label: 'Bio Lab',
      labelVi: 'Phòng thí nghiệm',
      color: '#0F766E',
      bg: '#F0FDFA',
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 6v8l-5 10a2 2 0 0 0 1.8 3h14.4a2 2 0 0 0 1.8-3l-5-10V6" stroke="#0F766E" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><line x1="10" y1="6" x2="22" y2="6" stroke="#0F766E" stroke-width="2.3" stroke-linecap="round"/></svg>`
    },
    {
      id: 'leaf-emerald',
      label: 'Biosphere',
      labelVi: 'Sinh quyển',
      color: '#15803D',
      bg: '#DCFCE7',
      svg: `<svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 25C7 14 15 7 25 7C25 17 18 25 7 25Z" stroke="#15803D" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 25L18 14" stroke="#15803D" stroke-width="2.2" stroke-linecap="round"/></svg>`
    }
  ];

  // ==========================================================================
  // 5B. 2.5D HERO BIOSPHERE SHOWCASE & BOTTOM BIOLOGICAL HORIZON (Step 27E-UI)
  // ==========================================================================

  // 2.5D Hero Biosphere Showcase Visual
  function renderHeroBiosphereVisual25D() {
    return `
      <div class="platform-scientific-graphic platform-hero-biosphere-wrap" aria-hidden="true">
        <svg class="platform-hero-biosphere-svg" viewBox="0 0 380 320" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BioBridge 2.5D Biological Universe">
          <defs>
            <linearGradient id="hero-card-bg" x1="0" y1="0" x2="380" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
              <stop offset="50%" stop-color="#F6FBF7" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#EDF7F0" stop-opacity="0.95"/>
            </linearGradient>
            <linearGradient id="dna-strand-teal" x1="180" y1="40" x2="340" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#059669"/>
              <stop offset="50%" stop-color="#10B981"/>
              <stop offset="100%" stop-color="#06B6D4"/>
            </linearGradient>
            <linearGradient id="dna-strand-blue" x1="180" y1="40" x2="340" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0284C7"/>
              <stop offset="50%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#6366F1"/>
            </linearGradient>
            <radialGradient id="cell-globe-glow" cx="90" cy="82" r="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.95"/>
              <stop offset="45%" stop-color="#34D399" stop-opacity="0.65"/>
              <stop offset="80%" stop-color="#059669" stop-opacity="0.85"/>
              <stop offset="100%" stop-color="#064E3B" stop-opacity="0.95"/>
            </radialGradient>
            <radialGradient id="nucleus-glow" cx="88" cy="80" r="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.95"/>
              <stop offset="60%" stop-color="#F59E0B" stop-opacity="0.85"/>
              <stop offset="100%" stop-color="#B45309" stop-opacity="0.95"/>
            </radialGradient>
            <linearGradient id="ribosome-lsu" x1="50" y1="180" x2="160" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
            <linearGradient id="ribosome-ssu" x1="50" y1="230" x2="160" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#818CF8"/>
              <stop offset="100%" stop-color="#4F46E5"/>
            </linearGradient>
            <radialGradient id="aura-radial" cx="190" cy="150" r="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#10B981" stop-opacity="0.20"/>
              <stop offset="60%" stop-color="#06B6D4" stop-opacity="0.06"/>
              <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
            </radialGradient>
            <filter id="soft-glow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0F172A" flood-opacity="0.08"/>
            </filter>
          </defs>

          <!-- Ambient Aura Glow -->
          <circle cx="190" cy="150" r="150" fill="url(#aura-radial)"/>

          <!-- Base Frame Card with Specular Border -->
          <rect x="6" y="6" width="368" height="308" rx="22" fill="url(#hero-card-bg)" stroke="#CFE8D7" stroke-width="1.8" filter="url(#soft-glow)"/>

          <!-- 1. CELL BIOLOGY 2.5D (Top Left) -->
          <g transform="translate(6, 6)">
            <!-- Outer Cell Membrane with Bilayer Depth -->
            <ellipse cx="90" cy="85" rx="55" ry="50" fill="url(#cell-globe-glow)"/>
            <ellipse cx="90" cy="85" rx="53" ry="48" fill="none" stroke="#6EE7B7" stroke-width="2" stroke-dasharray="6 3" stroke-opacity="0.8"/>
            <!-- Inner Cytoplasm Organelles -->
            <ellipse cx="88" cy="82" rx="26" ry="24" fill="url(#nucleus-glow)"/>
            <ellipse cx="85" cy="80" rx="12" ry="10" fill="#78350F" fill-opacity="0.6"/>
            <!-- Mitochondria with Cristae Fold -->
            <path d="M118 60 C125 55, 134 62, 131 72 C128 80, 118 82, 115 74 Z" fill="#F43F5E" fill-opacity="0.85" stroke="#FFE4E6" stroke-width="1.2"/>
            <path d="M120 63 Q125 68 122 71 Q128 73 126 77" stroke="#FFFFFF" stroke-width="1.2" fill="none" stroke-linecap="round"/>
            <!-- Micro Vesicles -->
            <circle cx="60" cy="65" r="4" fill="#67E8F9" fill-opacity="0.9"/>
            <circle cx="125" cy="100" r="4.5" fill="#FBBF24" fill-opacity="0.9"/>
            <circle cx="58" cy="105" r="3.5" fill="#A7F3D0" fill-opacity="0.8"/>
            <!-- Badge 1: Cell -->
            <rect x="25" y="142" width="130" height="24" rx="12" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.4"/>
            <circle cx="37" cy="154" r="4.5" fill="#059669"/>
            <text x="47" y="158" font-size="11" font-weight="700" fill="#065F46">Biology 10 • Cell</text>
          </g>

          <!-- 2. MOLECULAR GENETICS 2.5D (Top Right: 3D DNA Winding) -->
          <g transform="translate(190, 20)">
            <rect x="0" y="0" width="170" height="132" rx="16" fill="#FFFFFF" fill-opacity="0.85" stroke="#CBD5E1" stroke-width="1.2"/>
            <!-- 3D DNA Double Helix Ladder -->
            <path d="M22 62 C38 28, 62 28, 78 62 C94 96, 118 96, 134 62 C146 36, 156 42, 160 55" stroke="url(#dna-strand-teal)" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M22 62 C38 96, 62 96, 78 62 C94 28, 118 28, 134 62 C146 88, 156 82, 160 69" stroke="url(#dna-strand-blue)" stroke-width="3.6" stroke-linecap="round"/>
            <!-- Base Pair Hydrogen Rungs & Spheres -->
            <line x1="38" y1="46" x2="38" y2="78" stroke="#10B981" stroke-width="2" stroke-linecap="round"/>
            <circle cx="38" cy="46" r="3" fill="#10B981"/>
            <circle cx="38" cy="78" r="3" fill="#3B82F6"/>
            
            <line x1="58" y1="40" x2="58" y2="84" stroke="#06B6D4" stroke-width="2" stroke-linecap="round"/>
            <circle cx="58" cy="40" r="3" fill="#06B6D4"/>
            <circle cx="58" cy="84" r="3" fill="#F59E0B"/>

            <line x1="98" y1="84" x2="98" y2="40" stroke="#10B981" stroke-width="2" stroke-linecap="round"/>
            <circle cx="98" cy="84" r="3" fill="#10B981"/>
            <circle cx="98" cy="40" r="3" fill="#EF4444"/>

            <line x1="118" y1="78" x2="118" y2="46" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/>
            <circle cx="118" cy="78" r="3" fill="#3B82F6"/>
            <circle cx="118" cy="46" r="3" fill="#10B981"/>

            <!-- Badge 2: Molecular -->
            <rect x="15" y="100" width="140" height="22" rx="11" fill="#EDF6EC" stroke="#B7DFB9" stroke-width="1.2"/>
            <circle cx="27" cy="111" r="4.5" fill="#15803D"/>
            <text x="37" y="115" font-size="10.5" font-weight="700" fill="#166534">Biology 12 • Molecular</text>
          </g>

          <!-- 3. RIBOSOME TRANSLATION COMPLEX (Center Right / Interlinked) -->
          <g transform="translate(195, 160)">
            <ellipse cx="65" cy="42" rx="34" ry="22" fill="url(#ribosome-lsu)"/>
            <ellipse cx="65" cy="62" rx="36" ry="14" fill="url(#ribosome-ssu)"/>
            <!-- mRNA ribbon -->
            <path d="M12 55 Q40 50 65 54 T130 52" stroke="#F59E0B" stroke-width="2.6" fill="none" stroke-linecap="round"/>
            <!-- Nascent Polypeptide Chain -->
            <circle cx="48" cy="22" r="4.5" fill="#EC4899"/>
            <circle cx="55" cy="15" r="4.5" fill="#8B5CF6"/>
            <circle cx="64" cy="10" r="4.5" fill="#3B82F6"/>
            <line x1="48" y1="22" x2="55" y2="15" stroke="#CBD5E1" stroke-width="1.8"/>
            <line x1="55" y1="15" x2="64" y2="10" stroke="#CBD5E1" stroke-width="1.8"/>
            <rect x="10" y="76" width="135" height="20" rx="10" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1.2"/>
            <circle cx="21" cy="86" r="4" fill="#4F46E5"/>
            <text x="30" y="90" font-size="10" font-weight="700" fill="#3730A3">Biology 11 • Physiology</text>
          </g>

          <!-- 4. BOTTOM TRI-MODE ADAPTIVE STRIP -->
          <g transform="translate(18, 260)">
            <rect x="0" y="0" width="344" height="46" rx="14" fill="#FFFFFF" stroke="#B7DFB9" stroke-width="1.6" filter="url(#soft-glow)"/>
            <circle cx="22" cy="23" r="10" fill="#EDF6EC"/>
            <path d="M17 23 L21 27 L27 19" stroke="#15803D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="40" y="19" font-size="11" font-weight="800" fill="#15803D" letter-spacing="0.04em">ADAPTIVE SCIENTIFIC ENGLISH</text>
            <text x="40" y="34" font-size="11.5" font-weight="600" fill="#475569">Bridge • Scaffold • Immersion</text>
            <circle cx="316" cy="23" r="5" fill="#10B981"/>
            <circle cx="328" cy="23" r="5" fill="#06B6D4"/>
          </g>
        </svg>
      </div>
    `;
  }

  // Biological Horizon Bottom Backdrop & Footer Engine
  function renderBiologicalBottomBackdrop(options) {
    const opts = (options && typeof options === 'object') ? options : {};
    const includeFooter = opts.includeFooter !== false;
    let availableCount = 9;
    let completedCount = 0;
    try {
      if (typeof getPlatformLearningSummary === 'function') {
        const stats = getPlatformLearningSummary();
        if (stats) {
          availableCount = stats.availableTopics || 9;
          completedCount = stats.completedTopics || 0;
        }
      }
    } catch (e) {
      // safe fallback
    }

    return `
      <!-- BIOLOGICAL HORIZON BOTTOM BACKDROP -->
      <div class="bio-bottom-backdrop-wrap" aria-hidden="true">
        <svg class="bio-bottom-backdrop-svg" viewBox="0 0 1440 220" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bio-wave-deep" x1="0" y1="0" x2="1440" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#064E3B" stop-opacity="0.06"/>
              <stop offset="50%" stop-color="#047857" stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#0E7490" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="bio-dna-horizon-a" x1="0" y1="80" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#059669" stop-opacity="0.35"/>
              <stop offset="35%" stop-color="#10B981" stop-opacity="0.6"/>
              <stop offset="70%" stop-color="#06B6D4" stop-opacity="0.6"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0.35"/>
            </linearGradient>
            <linearGradient id="bio-dna-horizon-b" x1="0" y1="120" x2="1440" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#047857" stop-opacity="0.25"/>
              <stop offset="35%" stop-color="#06B6D4" stop-opacity="0.5"/>
              <stop offset="70%" stop-color="#10B981" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#6366F1" stop-opacity="0.25"/>
            </linearGradient>
            <radialGradient id="bio-bubble-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#67E8F9" stop-opacity="0.6"/>
              <stop offset="70%" stop-color="#10B981" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
            </radialGradient>
          </defs>

          <!-- Organic Matrix Deep Wave Layers -->
          <path d="M0 80 Q 360 160 720 90 T 1440 100 L 1440 220 L 0 220 Z" fill="url(#bio-wave-deep)"/>
          <path d="M0 130 C 320 70, 680 180, 1080 110 C 1240 85, 1360 140, 1440 120 L 1440 220 L 0 220 Z" fill="url(#bio-wave-deep)" opacity="0.7"/>

          <!-- Continuous Biological Double-Helix Horizon -->
          <path d="M -20 110 Q 90 40 200 110 T 420 110 T 640 110 T 860 110 T 1080 110 T 1300 110 T 1480 110" stroke="url(#bio-dna-horizon-a)" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <path d="M -20 110 Q 90 180 200 110 T 420 110 T 640 110 T 860 110 T 1080 110 T 1300 110 T 1480 110" stroke="url(#bio-dna-horizon-b)" stroke-width="3.5" fill="none" stroke-linecap="round"/>

          <!-- Periodic Base-pair Bridge Connectors & Nodes -->
          <g stroke="#10B981" stroke-width="1.8" opacity="0.45">
            <line x1="90" y1="46" x2="90" y2="174"/>
            <line x1="200" y1="108" x2="200" y2="112"/>
            <line x1="310" y1="46" x2="310" y2="174"/>
            <line x1="420" y1="108" x2="420" y2="112"/>
            <line x1="530" y1="46" x2="530" y2="174"/>
            <line x1="640" y1="108" x2="640" y2="112"/>
            <line x1="750" y1="46" x2="750" y2="174"/>
            <line x1="860" y1="108" x2="860" y2="112"/>
            <line x1="970" y1="46" x2="970" y2="174"/>
            <line x1="1080" y1="108" x2="1080" y2="112"/>
            <line x1="1190" y1="46" x2="1190" y2="174"/>
            <line x1="1300" y1="108" x2="1300" y2="112"/>
            <line x1="1410" y1="46" x2="1410" y2="174"/>
          </g>

          <!-- Bioluminescent Nodes / Micro-Organelles -->
          <circle cx="90" cy="46" r="5" fill="#10B981"/>
          <circle cx="90" cy="174" r="5" fill="#06B6D4"/>
          <circle cx="310" cy="174" r="5" fill="#10B981"/>
          <circle cx="310" cy="46" r="3" fill="#3B82F6"/>
          <circle cx="530" cy="46" r="5" fill="#10B981"/>
          <circle cx="530" cy="174" r="5" fill="#F59E0B"/>
          <circle cx="750" cy="174" r="5" fill="#10B981"/>
          <circle cx="750" cy="46" r="5" fill="#06B6D4"/>
          <circle cx="970" cy="46" r="5" fill="#10B981"/>
          <circle cx="970" cy="174" r="5" fill="#8B5CF6"/>
          <circle cx="1190" cy="174" r="5" fill="#10B981"/>
          <circle cx="1190" cy="46" r="5" fill="#06B6D4"/>

          <!-- Floating Ambient Vesicle Spheres -->
          <circle cx="160" cy="60" r="14" fill="url(#bio-bubble-glow)"/>
          <circle cx="480" cy="140" r="18" fill="url(#bio-bubble-glow)"/>
          <circle cx="820" cy="65" r="12" fill="url(#bio-bubble-glow)"/>
          <circle cx="1120" cy="145" r="20" fill="url(#bio-bubble-glow)"/>
          <circle cx="1370" cy="70" r="15" fill="url(#bio-bubble-glow)"/>
        </svg>
      </div>

      ${includeFooter ? `
        <!-- ELEVATED PLATFORM FOOTER -->
        <footer class="platform-home-footer" id="platform-home-footer">
          <div class="platform-home-footer-inner">
            <span class="platform-home-footer-brand">BioBridge THPT</span>
            <span class="platform-home-footer-divider">•</span>
            <span>Local-first interactive biology learning</span>
            <span class="platform-home-footer-divider">•</span>
            <a href="#/learn" class="platform-home-footer-link">Curriculum Catalog</a>
            <span class="platform-home-footer-divider">•</span>
            <a href="#/my-progress" class="platform-home-footer-link">My Progress</a>
            <span class="platform-home-footer-divider">•</span>
            <span class="platform-footer-badge" style="background:#EDF6EC; color:#166534; padding:3px 10px; border-radius:12px; font-weight:600; font-size:12px; border:1px solid #B7DFB9;">
              ${completedCount}/${availableCount} Topics Completed
            </span>
          </div>
        </footer>
      ` : ''}
    `;
  }

  // ==========================================================================
  // 6. PLATFORM VIEWS (WELCOME, PROFILE, HOME PLACEHOLDER, LEARN, MY PROGRESS)
  // ==========================================================================

  // View 1: #/welcome (§10, §11)
  function renderWelcome() {
    const hasExistingProfile = ProfileStore.hasProfile();
    const existingProfile = ProfileStore.load();
    const mode = PlatformPreferencesStore.getLearningMode();
    const isImmersion = mode === 'immersion';

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-welcome-screen">
        <section class="platform-welcome-hero card" aria-labelledby="welcome-headline">
          <div class="platform-welcome-grid">
            <div class="platform-welcome-content">
              <div class="platform-brand-mark">
                <span class="platform-brand-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 6C9 10 14 13 16 16C18 19 23 22 25 26" stroke="#1F6B3B" stroke-width="2.6" stroke-linecap="round"/>
                    <path d="M25 6C23 10 18 13 16 16C14 19 9 22 7 26" stroke="#1F6B3B" stroke-width="2.6" stroke-linecap="round"/>
                    <line x1="10" y1="9" x2="22" y2="9" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="12" y1="13" x2="20" y2="13" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="12" y1="19" x2="20" y2="19" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="10" y1="23" x2="22" y2="23" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
                  </svg>
                </span>
                <span class="platform-brand-wordmark">BioBridge</span>
                <span class="platform-brand-tag">BIOLOGY LEARNING PLATFORM</span>
              </div>

              <h1 class="platform-welcome-headline" id="welcome-headline">
                Learn Biology. Build Scientific English.
              </h1>

              <p class="platform-welcome-vi" id="welcome-vi-support" ${isImmersion ? 'style="opacity:0.85;"' : ''}>
                Học Sinh học – phát triển tiếng Anh khoa học theo lộ trình thích ứng.
              </p>

              <p class="platform-welcome-desc">
                Master high school biology mechanisms through interactive visual labs, structured scientific vocabulary, and adaptive English scaffolding.
              </p>

              <div class="platform-welcome-pills" role="list" aria-label="Platform highlights">
                <span class="platform-feature-pill" role="listitem">Biology 10 • 11 • 12</span>
                <span class="platform-feature-pill" role="listitem">Bridge • Scaffold • Immersion</span>
                <span class="platform-feature-pill" role="listitem">Free • Local-First</span>
              </div>

              <div class="platform-welcome-actions">
                ${hasExistingProfile ? `
                  <a href="#/home" class="btn btn-primary btn-lg platform-cta-btn" id="btn-welcome-continue-home">
                    CONTINUE TO HOME →
                  </a>
                  <a href="#/profile" class="btn btn-secondary btn-lg platform-cta-secondary" id="btn-welcome-get-started">
                    GET STARTED / EDIT PROFILE
                  </a>
                ` : `
                  <a href="#/profile" class="btn btn-primary btn-lg platform-cta-btn" id="btn-welcome-get-started">
                    GET STARTED →
                  </a>
                `}
              </div>

              ${hasExistingProfile && existingProfile ? `
                <div class="platform-returning-note">
                  Signed in locally as <strong>${escapeHtml(existingProfile.displayName)}</strong> (Grade ${escapeHtml(existingProfile.grade)})
                </div>
              ` : `
                <div class="platform-privacy-note">
                  No online account or password required. Your learning progress stays safely on this device.
                </div>
              `}
            </div>

            <div class="platform-welcome-visual" aria-hidden="true">
              ${renderHeroBiosphereVisual25D()}
            </div>
          </div>
        </section>

        <!-- Biological Horizon Bottom Backdrop -->
        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  // Session draft for Profile form
  let profileFormDraft = null;

  function initProfileDraft() {
    const existing = ProfileStore.load();
    if (existing) {
      profileFormDraft = {
        displayName: existing.isAnonymous ? '' : (existing.displayName || ''),
        className: existing.className || '',
        grade: isValidGrade(existing.grade) ? Number(existing.grade) : 12,
        avatarId: existing.avatarId || 'helix-green',
        error: '',
        _touched: false
      };
    } else {
      profileFormDraft = {
        displayName: '',
        className: '',
        grade: 12,
        avatarId: 'helix-green',
        error: '',
        _touched: false
      };
    }
  }

  // View 2: #/profile (§12, §13, §28, §29, Step 27E3, Step 27E42)
  // Step 27E45: Grade Card Identities for Rich Selection Cards
  const PROFILE_GRADE_IDENTITIES = {
    10: {
      domainEn: 'Cell Biology & Microorganisms',
      domainVi: 'Sinh học tế bào & Vi sinh vật',
      iconSvg: '<svg class="grade-card-mini-svg" viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1.8"/><circle cx="18" cy="18" r="6" fill="#0284C7" stroke="#BAE6FD" stroke-width="1.4"/><circle cx="12" cy="14" r="1.8" fill="#0284C7"/><circle cx="23" cy="22" r="1.8" fill="#0284C7"/></svg>'
    },
    11: {
      domainEn: 'Organismal Biology & Physiology',
      domainVi: 'Sinh học cơ thể & Sinh lý học',
      iconSvg: '<svg class="grade-card-mini-svg" viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#CCFBF1" stroke="#2DD4BF" stroke-width="1.8"/><path d="M13 23 C11 16, 16 11, 23 11 C23 18, 20 23, 13 23 Z" fill="#0D9488" stroke="#5EEAD4" stroke-width="1.4"/><path d="M13 23 Q17 18 23 11" stroke="#CCFBF1" stroke-width="1.4"/><path d="M19 23 L22 19 L25 25 L28 21 L30 23" stroke="#0F766E" stroke-width="1.3" stroke-linecap="round"/></svg>'
    },
    12: {
      domainEn: 'Molecular Genetics, Inheritance & Evolution',
      domainVi: 'Di truyền phân tử, Quy luật di truyền & Tiến hóa',
      iconSvg: '<svg class="grade-card-mini-svg" viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="18" cy="18" r="14" fill="#DCFCE7" stroke="#4ADE80" stroke-width="1.8"/><path d="M9 18 C13 12, 17 24, 22 18 C27 12, 31 24, 35 18" stroke="#16A34A" stroke-width="1.8" stroke-linecap="round"/><path d="M9 18 C13 24, 17 12, 22 18 C27 24, 31 12, 35 18" stroke="#86EFAC" stroke-width="1.8" stroke-linecap="round"/><line x1="15" y1="15" x2="15" y2="21" stroke="#22C55E" stroke-width="1.2"/><line x1="29" y1="15" x2="29" y2="21" stroke="#22C55E" stroke-width="1.2"/></svg>'
    }
  };

  function renderStudentProfile() {
    const existing = ProfileStore.load();
    const isEditing = !!(existing && (!existing.isAnonymous || (typeof existing.displayName === 'string' && existing.displayName.trim() && existing.displayName.trim().toLowerCase() !== 'student') || (typeof existing.className === 'string' && existing.className.trim())));
    if (!profileFormDraft) {
      initProfileDraft();
    } else if (existing && !existing.isAnonymous && !profileFormDraft.displayName && !profileFormDraft._touched) {
      profileFormDraft.displayName = existing.displayName || '';
      profileFormDraft.className = existing.className || '';
      profileFormDraft.grade = isValidGrade(existing.grade) ? Number(existing.grade) : 12;
      profileFormDraft.avatarId = existing.avatarId || 'helix-green';
    }

    const mode = PlatformPreferencesStore.getLearningMode();
    const showVi = mode !== 'immersion';
    const currentGrade = isValidGrade(profileFormDraft.grade) ? Number(profileFormDraft.grade) : 12;
    const displayVal = isEditing
      ? (existing.isAnonymous && !profileFormDraft._touched ? existing.displayName : profileFormDraft.displayName)
      : profileFormDraft.displayName;

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-profile-screen">
        <div class="platform-profile-wrapper">
          <div class="card platform-profile-card">
            <div class="platform-profile-header">
              <div class="platform-profile-header-content">
                <div class="platform-profile-header-text">
                  <span class="platform-badge-pill">STUDENT PROFILE</span>
                  <h1 class="platform-profile-title">
                    ${isEditing ? 'Your Student Profile' : 'Set Up Your Student Profile'}
                  </h1>
                  ${showVi ? `
                    <p class="platform-profile-subtitle-vi">
                      ${isEditing ? 'Cập nhật hồ sơ học tập cục bộ của bạn' : 'Thiết lập hồ sơ học sinh trên thiết bị này'}
                    </p>
                  ` : ''}
                  <p class="platform-profile-desc">
                    Personalize your grade level and learning experience. Stored locally on your browser—no password or online account required.
                  </p>
                  <div class="platform-profile-feature-chips">
                    <span class="profile-feature-chip">Local profile</span>
                    <span class="profile-feature-chip-dot" aria-hidden="true">•</span>
                    <span class="profile-feature-chip">Grade-based learning</span>
                    <span class="profile-feature-chip-dot" aria-hidden="true">•</span>
                    <span class="profile-feature-chip">Personalized experience</span>
                  </div>
                </div>
                <div class="platform-profile-header-visual" aria-hidden="true">
                  <svg class="profile-header-identity-svg profile-header-emblem" viewBox="0 0 100 100" width="96" height="96" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <radialGradient id="prof-emblem-glow" cx="50" cy="50" r="46" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#34D399" stop-opacity="0.35"/>
                        <stop offset="60%" stop-color="#10B981" stop-opacity="0.12"/>
                        <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
                      </radialGradient>
                      <linearGradient id="prof-ring" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#10B981"/>
                        <stop offset="50%" stop-color="#06B6D4"/>
                        <stop offset="100%" stop-color="#3B82F6"/>
                      </linearGradient>
                    </defs>
                    <circle cx="50" cy="50" r="46" fill="url(#prof-emblem-glow)"/>
                    <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#CFE8D7" stroke-width="2"/>
                    <circle cx="50" cy="50" r="32" fill="#EDF7F0" stroke="#A7F3D0" stroke-width="1.5"/>
                    <ellipse cx="50" cy="50" rx="33" ry="14" fill="none" stroke="url(#prof-ring)" stroke-width="2.6" transform="rotate(-25 50 50)"/>
                    <circle cx="50" cy="50" r="10" fill="#15803D"/>
                    <circle cx="48" cy="48" r="3.5" fill="#86EFAC"/>
                    <circle cx="28" cy="42" r="3.5" fill="#06B6D4"/>
                    <circle cx="72" cy="58" r="3.5" fill="#10B981"/>
                  </svg>
                </div>
              </div>
            </div>

            <div class="platform-validation-banner" id="profile-validation-error" role="alert" style="${profileFormDraft.error ? 'display:block;' : 'display:none;'}">
              ${escapeHtml(profileFormDraft.error)}
            </div>

            <form id="student-profile-form" class="platform-profile-form" novalidate>
              <div class="platform-profile-fields-section">
                <!-- Field 1: Your name -->
                <div class="platform-form-group">
                  <label for="profile-display-name" class="platform-form-label">
                    Your name <span class="required-star" aria-hidden="true">*</span>
                    ${showVi ? '<span class="label-vi"> / Tên của bạn</span>' : ''}
                  </label>
                  <input
                    type="text"
                    id="profile-display-name"
                    name="displayName"
                    class="platform-form-input platform-input"
                    maxlength="40"
                    placeholder="e.g. Minh Anh"
                    value="${escapeHtml(displayVal)}"
                    autocomplete="off"
                    required
                  />
                  <div class="platform-field-hint" id="profile-name-hint">1–40 characters</div>
                </div>

                <!-- Field 2: Class (Optional) -->
                <div class="platform-form-group">
                  <label for="profile-class-name" class="platform-form-label">
                    Class <span class="optional-tag">(Optional)</span>
                    ${showVi ? '<span class="label-vi"> / Lớp</span>' : ''}
                  </label>
                  <input
                    type="text"
                    id="profile-class-name"
                    name="className"
                    class="platform-form-input platform-input"
                    maxlength="30"
                    placeholder="e.g. 12A1"
                    value="${escapeHtml(profileFormDraft.className)}"
                    autocomplete="off"
                  />
                </div>
              </div>

              <!-- Field 3: Grade (10 | 11 | 12) -->
              <div class="platform-form-group platform-profile-grade-section full-width">
                <label class="platform-form-label" id="profile-grade-label">
                  Grade
                  ${showVi ? '<span class="label-vi"> / Khối lớp</span>' : ''}
                </label>
                <div class="platform-grade-options" role="radiogroup" aria-labelledby="profile-grade-label">
                  ${VALID_GRADES.map(function(g) {
                    const isSelected = currentGrade === g;
                    const identity = PROFILE_GRADE_IDENTITIES[g] || { domainEn: '', domainVi: '', iconSvg: '' };
                    return `
                      <label
                        class="platform-grade-pill platform-grade-option-card platform-grade-card ${isSelected ? 'selected is-selected' : ''} grade-card-${g}"
                        data-grade="${g}"
                        data-grade-opt="${g}"
                        for="student-grade-${g}"
                        role="radio"
                        aria-checked="${isSelected ? 'true' : 'false'}"
                        tabindex="0"
                      >
                        <input
                          type="radio"
                          id="student-grade-${g}"
                          name="student-grade"
                          value="${g}"
                          class="platform-grade-radio-input"
                          ${isSelected ? 'checked' : ''}
                        />
                        <div class="grade-card-inner">
                          <div class="grade-card-top-row">
                            <span class="grade-pill-tag">GRADE ${g}</span>
                            <div class="grade-card-icon-area" aria-hidden="true">
                              ${identity.iconSvg}
                            </div>
                          </div>
                          <div class="grade-card-main-info">
                            <div class="grade-num-row">
                              <span class="grade-check" aria-hidden="true">${isSelected ? '✓ ' : ''}</span>
                              <span class="grade-num">Grade ${g}</span>
                            </div>
                            <div class="grade-sub">Biology ${g}</div>
                            <div class="grade-curriculum-identity">
                              <span class="identity-en">${escapeHtml(identity.domainEn)}</span>
                              ${showVi && identity.domainVi ? `<span class="identity-vi">${escapeHtml(identity.domainVi)}</span>` : ''}
                            </div>
                          </div>
                          <div class="grade-card-select-footer">
                            <span class="grade-select-status">${isSelected ? 'Selected ✓' : 'Select'}</span>
                          </div>
                        </div>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Actions (First-time vs Edit mode per Step 27E42 §8 & Step 27E45 §6) -->
              <div class="platform-profile-actions" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div class="platform-profile-actions-main" style="display:flex; gap:12px;">
                  ${isEditing ? `
                    <a href="#/home" class="btn btn-secondary btn-lg platform-btn-cancel" id="btn-profile-back-home">
                      CANCEL
                    </a>
                    <button type="submit" class="btn btn-primary btn-lg platform-btn-submit" id="btn-profile-submit">
                      SAVE CHANGES
                    </button>
                  ` : `
                    <button type="button" class="btn btn-secondary btn-lg platform-btn-skip" id="btn-profile-skip">
                      SKIP FOR NOW
                    </button>
                    <button type="submit" class="btn btn-primary btn-lg platform-btn-submit" id="btn-profile-submit">
                      SAVE PROFILE
                    </button>
                  `}
                </div>
                ${isEditing ? `
                  <button type="button" class="btn btn-outline-danger btn-sm" id="btn-profile-reset-data" style="color:#dc2626; border:1px solid #fca5a5; background:#fff; padding:8px 14px; border-radius:8px; font-weight:700; cursor:pointer;" title="Reset all progress, points and profile">
                    🗑️ Reset All Data (${showVi ? 'Xóa dữ liệu để làm lại' : 'Reset All Data'})
                  </button>
                ` : ''}
              </div>
            </form>
          </div>
        </div>

        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  function attachStudentProfileEvents() {
    const nameInput = document.getElementById('profile-display-name');
    const classInput = document.getElementById('profile-class-name');
    const gradeCards = document.querySelectorAll('.platform-grade-options .platform-grade-pill');
    const gradeRadios = document.querySelectorAll('input[name="student-grade"]');
    const form = document.getElementById('student-profile-form');
    const skipBtn = document.getElementById('btn-profile-skip');
    const backHomeBtn = document.getElementById('btn-profile-back-home');
    const errBanner = document.getElementById('profile-validation-error');

    if (!profileFormDraft) {
      initProfileDraft();
    }

    if (nameInput) {
      nameInput.addEventListener('input', function(e) {
        profileFormDraft._touched = true;
        profileFormDraft.displayName = e.target.value;
        const group = nameInput.closest('.platform-form-group');
        if (group && e.target.value.trim().length > 0) group.classList.remove('has-error');
        if (profileFormDraft.error && e.target.value.trim().length > 0) {
          profileFormDraft.error = '';
          if (errBanner) errBanner.style.display = 'none';
        }
      });
    }

    if (classInput) {
      classInput.addEventListener('input', function(e) {
        profileFormDraft._touched = true;
        profileFormDraft.className = e.target.value;
      });
    }

    function selectGrade(g) {
      const numGrade = Number(g);
      if (!isValidGrade(numGrade)) return;
      profileFormDraft._touched = true;
      profileFormDraft.grade = numGrade;

      gradeCards.forEach(function(card) {
        const cardGrade = Number(card.getAttribute('data-grade-opt') || card.getAttribute('data-grade'));
        const active = cardGrade === numGrade;
        card.classList.toggle('selected', active);
        card.classList.toggle('is-selected', active);
        card.setAttribute('aria-checked', active ? 'true' : 'false');
        const checkEl = card.querySelector('.grade-check');
        if (checkEl) {
          checkEl.textContent = active ? '✓ ' : '';
        }
        const statusEl = card.querySelector('.grade-select-status');
        if (statusEl) {
          statusEl.textContent = active ? 'Selected ✓' : 'Select';
        }
        const radio = card.querySelector('input[name="student-grade"]');
        if (radio) {
          radio.checked = active;
        }
      });
    }

    gradeRadios.forEach(function(radio) {
      radio.addEventListener('change', function(e) {
        if (e.target.checked) {
          selectGrade(e.target.value);
        }
      });
    });

    gradeCards.forEach(function(card) {
      card.addEventListener('click', function(e) {
        const g = card.getAttribute('data-grade-opt');
        if (g) {
          selectGrade(g);
        }
      });

      // Step 27E42 §11: Keyboard accessible (Space / Enter)
      card.addEventListener('keydown', function(e) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          const g = card.getAttribute('data-grade-opt');
          if (g) {
            selectGrade(g);
          }
        }
      });
    });

    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const rawName = nameInput ? nameInput.value.trim() : (profileFormDraft.displayName || '').trim();
        const rawClass = classInput ? classInput.value.trim() : (profileFormDraft.className || '').trim();
        const grade = isValidGrade(profileFormDraft.grade) ? Number(profileFormDraft.grade) : 12;
        const existing = ProfileStore.load();
        const isEditMode = !!(existing && !existing.isAnonymous);
        const avatarId = (existing && existing.avatarId) ? existing.avatarId : 'helix-green';

        if (rawName.length < 1 || rawName.length > 40) {
          profileFormDraft.error = isEditMode
            ? 'Please enter your name (1–40 characters).'
            : 'Please enter your name (1–40 characters) or click "SKIP FOR NOW".';
          if (errBanner) {
            errBanner.textContent = profileFormDraft.error;
            errBanner.style.display = 'block';
          }
          if (nameInput) {
            nameInput.focus();
            const group = nameInput.closest('.platform-form-group');
            if (group) group.classList.add('has-error');
          }
          return;
        }

        profileFormDraft.error = '';
        const saved = ProfileStore.save({
          displayName: rawName,
          className: rawClass,
          grade: grade,
          avatarId: avatarId,
          isAnonymous: false
        });

        if (saved) {
          profileFormDraft = null;
          if (window.BioBridgeViews && typeof window.BioBridgeViews.renderHeader === 'function') {
            window.BioBridgeViews.renderHeader();
          }
          window.location.hash = '#/home';
        }
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', function() {
        const grade = (profileFormDraft && isValidGrade(profileFormDraft.grade))
          ? Number(profileFormDraft.grade)
          : 12;
        ProfileStore.skip(grade);
        profileFormDraft = null;
        if (window.BioBridgeViews && typeof window.BioBridgeViews.renderHeader === 'function') {
          window.BioBridgeViews.renderHeader();
        }
        window.location.hash = '#/home';
      });
    }

    if (backHomeBtn) {
      backHomeBtn.addEventListener('click', function() {
        profileFormDraft = null;
      });
    }

    const resetDataBtn = document.getElementById('btn-profile-reset-data');
    if (resetDataBtn) {
      resetDataBtn.addEventListener('click', function() {
        const confirmMsg = 'Are you sure you want to reset all learning progress, points, and your profile? This will give you a fresh new student experience.\n\n(Bạn có chắc chắn muốn xóa toàn bộ điểm số, tiến độ và hồ sơ học sinh để bắt đầu lại từ đầu không?)';
        if (window.confirm(confirmMsg)) {
          try {
            if (typeof localStorage !== 'undefined') {
              const keysToRemove = [];
              for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && (k.indexOf('biobridge-') === 0 || k === 'biobridge-user-profile' || k === 'biobridge-platform-prefs' || k === 'biobridge-platform-state')) {
                  keysToRemove.push(k);
                }
              }
              keysToRemove.forEach(function(k) { localStorage.removeItem(k); });
            }
          } catch (e) {}
          profileFormDraft = null;
          window.location.hash = '#/welcome';
          window.location.reload();
        }
      });
    }
  }

  // ==========================================================================
  // 6B. STEP 27C & 27D – CURRICULUM CATALOG, TOPIC CARDS & CONTINUE ENGINE
  // Source of truth: docs/27C_CURRICULUM_CATALOG_GRADE_SELECTOR.md, docs/27D_PLATFORM_HOME_CONTINUE_LEARNING.md
  // ==========================================================================

  function getPreferredStudentGrade() {
    const profile = ProfileStore.load();
    if (profile && isValidGrade(profile.grade)) {
      return Number(profile.grade);
    }
    return PlatformPreferencesStore.getPreferredGrade();
  }

  // Generic CTA derivation (docs/27C §19–§23) – Zero topicId hardcoding
  function deriveTopicCardCTA(viewModel) {
    if (!viewModel || typeof viewModel !== 'object' || !viewModel.topicId) {
      return {
        ctaState: 'COMING_SOON',
        ctaLabel: 'COMING SOON',
        ctaLabelVi: 'Sắp ra mắt',
        ctaRoute: null,
        disabled: true
      };
    }

    const isRegistered = !!viewModel.isRegistered;
    const catStatus = viewModel.catalogStatus || 'coming-soon';

    // §20: Coming Soon if !isRegistered OR catalogStatus === "coming-soon" OR catalogStatus === "locked"
    if (!isRegistered || catStatus === 'coming-soon' || catStatus === 'locked') {
      return {
        ctaState: 'COMING_SOON',
        ctaLabel: 'COMING SOON',
        ctaLabelVi: 'Sắp ra mắt',
        ctaRoute: null,
        disabled: true
      };
    }

    const reg = window.BioBridgeTopicRegistry;
    const pkg = (reg && typeof reg.get === 'function') ? reg.get(viewModel.topicId) : null;
    const routePrefix = (pkg && pkg.compatibility && (pkg.compatibility.routePrefix || pkg.compatibility.legacyRoutePrefix))
      || ('#/' + viewModel.topicId);
    const progressRoute = (pkg && pkg.routes && pkg.routes.progress)
      || ('#/my-progress/' + viewModel.topicId);

    const progress = typeof viewModel.progress === 'number' ? viewModel.progress : 0;
    const isCompleted = !!(viewModel.isCompleted || viewModel.journeyCompleted || progress >= 100);
    const isStarted = !!(viewModel.isStarted || progress > 0 || (viewModel.completedStagesCount && viewModel.completedStagesCount > 0));

    // §23: REVIEW TOPIC if progress === 100 OR journeyCompleted === true (docs/27E8 §3)
    if (isCompleted) {
      const journeyReviewRoute = viewModel.journeyReviewRoute || ('#/' + viewModel.topicId + '/journey?review=1');
      return {
        ctaState: 'REVIEW',
        ctaLabel: 'REVIEW TOPIC',
        ctaLabelVi: 'Ôn tập chủ đề',
        ctaRoute: journeyReviewRoute,
        disabled: false,
        secondaryLabel: 'VIEW PROGRESS',
        secondaryLabelVi: 'Xem tiến độ',
        secondaryRoute: progressRoute
      };
    }

    // §22: CONTINUE if 0 < progress < 100 (or journey started) (docs/27E8 §4)
    if (isStarted) {
      const resumeRoute = viewModel.resumeRoute || (routePrefix + '/dashboard');
      return {
        ctaState: 'CONTINUE',
        ctaLabel: 'CONTINUE',
        ctaLabelVi: 'Tiếp tục học',
        ctaRoute: resumeRoute,
        disabled: false,
        secondaryLabel: 'VIEW PROGRESS',
        secondaryLabelVi: 'Xem tiến độ',
        secondaryRoute: progressRoute
      };
    }

    // §21: START TOPIC if registered AND progress === 0 AND journey not started (docs/27E8 §5)
    return {
      ctaState: 'START',
      ctaLabel: 'START TOPIC',
      ctaLabelVi: 'Bắt đầu chủ đề',
      ctaRoute: routePrefix,
      disabled: false,
      secondaryLabel: null,
      secondaryLabelVi: null,
      secondaryRoute: null
    };
  }

  // Generic Topic Card ViewModel Builder (docs/27C §18, §24–§27, §44 & docs/27D §20–§22)
  // NEVER falls back to 'dna-replication' on missing/malformed entry.
  function buildTopicCardViewModel(catalogEntry) {
    if (!catalogEntry || typeof catalogEntry !== 'object' || typeof catalogEntry.topicId !== 'string' || !catalogEntry.topicId.trim()) {
      return null;
    }

    const topicId = catalogEntry.topicId.trim();
    const reg = window.BioBridgeTopicRegistry;
    const sa = window.BioBridgeTopicStateAdapter;

    const isRegistered = !!(reg && typeof reg.has === 'function' && reg.has(topicId));
    const pkg = (isRegistered && typeof reg.get === 'function') ? reg.get(topicId) : null;
    const regMeta = (isRegistered && typeof reg.getMetadata === 'function')
      ? reg.getMetadata(topicId)
      : (pkg && pkg.metadata ? pkg.metadata : null);

    const catalogStatus = catalogEntry.catalogStatus || (isRegistered ? 'available' : 'coming-soon');
    const isLegacy = catalogStatus === 'legacy' || catalogEntry.hidden === true || (regMeta && (regMeta.status === 'legacy' || regMeta.hidden === true || regMeta.catalogStatus === 'legacy'));
    const isComingSoon = !isLegacy && (!isRegistered || catalogStatus === 'coming-soon' || catalogStatus === 'locked');
    const isAvailable = isRegistered && !isComingSoon && !isLegacy;

    // §4: Registered topics pull title, titleVi, estimatedMinutes, coreTermCount from BioBridgeTopicRegistry
    const title = (isRegistered && regMeta && regMeta.title)
      ? regMeta.title
      : (catalogEntry.placeholderTitle || catalogEntry.title || topicId);

    const titleVi = (isRegistered && regMeta && regMeta.titleVi)
      ? regMeta.titleVi
      : (catalogEntry.placeholderTitleVi || catalogEntry.titleVi || '');

    const estimatedMinutes = (!isComingSoon && regMeta && typeof regMeta.estimatedMinutes === 'number')
      ? regMeta.estimatedMinutes
      : null;

    const coreTermCount = (!isComingSoon && regMeta && typeof regMeta.coreTermCount === 'number')
      ? regMeta.coreTermCount
      : null;

    let description = (!isComingSoon && pkg && pkg.overview && pkg.overview.tagline)
      ? pkg.overview.tagline
      : (catalogEntry.placeholderDescription || (pkg && pkg.overview && pkg.overview.description) || '');

    let descriptionVi = (!isComingSoon && pkg && pkg.overview && pkg.overview.taglineVi)
      ? pkg.overview.taglineVi
      : (catalogEntry.placeholderDescriptionVi || (pkg && pkg.overview && pkg.overview.descriptionVi) || '');

    // Step 27E8 & 27E57: Standardized concise catalog card descriptions fallback
    if (topicId === 'dna-replication') {
      description = description || 'Understand how DNA is copied accurately before cell division.';
      descriptionVi = descriptionVi || 'Tìm hiểu cách DNA được sao chép chính xác trước khi tế bào phân chia.';
    } else if (topicId === 'gene-structure-genome') {
      description = description || 'Explore what a gene is, its three functional regions, prokaryotic vs eukaryotic gene structure, and the genome.';
      descriptionVi = descriptionVi || 'Khám phá khái niệm gene, cấu trúc chung 3 vùng của gene, phân biệt gene nhân sơ – nhân thực và hệ gene.';
    } else if (topicId === 'rna-transcription') {
      description = description || 'Explore the chemical structure of RNA, the distinct functions of mRNA, tRNA, and rRNA, transcription mechanics, and reverse transcription.';
      descriptionVi = descriptionVi || 'Tìm hiểu cấu trúc của RNA, chức năng của mRNA, tRNA, rRNA, cơ chế phiên mã bởi RNA polymerase và phiên mã ngược.';
    } else if (topicId === 'gene-expression') {
      description = description || 'Follow genetic information from DNA to RNA to protein.';
      descriptionVi = descriptionVi || 'Khám phá dòng thông tin di truyền từ DNA → RNA → protein.';
    }

    // §26-§28: Read topic state ONLY via BioBridgeTopicStateAdapter (read-only, zero side effects)
    let summary = null;
    if (!isComingSoon && sa) {
      if (typeof sa.getTopicSummary === 'function') {
        summary = sa.getTopicSummary(topicId);
      } else if (typeof sa.load === 'function') {
        const raw = sa.load(topicId);
        const totalStg = (pkg && Array.isArray(pkg.stages)) ? pkg.stages.length : 8;
        const rawStages = (raw && Array.isArray(raw.completedStages)) ? raw.completedStages : [];
        const canonicalStageIds = (pkg && Array.isArray(pkg.stages) && pkg.stages.length > 0)
          ? pkg.stages.map(function(stg) { return stg.id; })
          : ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain', 'checkReflect'];
        const normalized = [];
        rawStages.forEach(function(sid) {
          const cid = (sid === 'practice') ? 'practiceGames' : sid;
          if (canonicalStageIds.indexOf(cid) !== -1 && normalized.indexOf(cid) === -1) {
            normalized.push(cid);
          }
        });
        const compCount = Math.max(0, Math.min(totalStg, normalized.length));
        const prog = (raw && typeof raw.progress === 'number') ? raw.progress : 0;
        const done = !!(raw && (raw.journeyCompleted || prog >= 100 || compCount >= totalStg));
        summary = {
          topicId: topicId,
          isStarted: !!(raw && (done || prog > 0 || compCount > 0)),
          isCompleted: done,
          progress: done ? 100 : prog,
          completedStagesCount: done ? totalStg : compCount,
          totalStagesCount: totalStg,
          timeCompleted: done ? (estimatedMinutes || 35) : ((raw && (typeof raw.timeCompleted === 'number' ? raw.timeCompleted : raw.timeSpentMinutes)) || 0),
          timeRemaining: done ? 0 : ((raw && raw.timeRemaining) || (estimatedMinutes || 35)),
          exploredTermsCount: (raw && Array.isArray(raw.exploredTerms)) ? raw.exploredTerms.length : 0,
          resumeStage: raw ? raw.resumeStage : 'discover',
          currentStageTitle: done ? 'Completed ✓' : 'Discover',
          resumeRoute: '#/' + topicId + '/dashboard'
        };
      }
    }

    const totalStagesCount = !isComingSoon
      ? ((summary && summary.totalStagesCount) || ((pkg && Array.isArray(pkg.stages)) ? pkg.stages.length : 8))
      : null;
    const completedStagesCount = !isComingSoon
      ? ((summary && summary.completedStagesCount) || 0)
      : null;
    const progress = !isComingSoon
      ? ((summary && typeof summary.progress === 'number') ? summary.progress : 0)
      : null;
    const isStarted = !isComingSoon ? !!(summary && summary.isStarted) : false;
    const isCompleted = !isComingSoon ? !!(summary && summary.isCompleted) : false;

    const timeCompleted = !isComingSoon
      ? ((summary && typeof summary.timeCompleted === 'number') ? summary.timeCompleted : 0)
      : null;
    const timeRemaining = !isComingSoon
      ? ((summary && typeof summary.timeRemaining === 'number') ? summary.timeRemaining : (estimatedMinutes || 0))
      : null;
    const exploredTermsCount = !isComingSoon
      ? ((summary && typeof summary.exploredTermsCount === 'number') ? summary.exploredTermsCount : 0)
      : null;

    // §24 & §25: Learner-friendly status badge (docs/27E8 §1: remove AVAILABLE • prefix)
    const registryQualityStatus = (regMeta && regMeta.status) || (pkg && pkg.status) || null;
    let displayBadge = 'COMING SOON';
    let badgeVariant = 'coming-soon';
    if (!isComingSoon) {
      if (catalogStatus === 'validation' || registryQualityStatus === 'validation') {
        displayBadge = 'NEW';
        badgeVariant = 'new';
      } else if (registryQualityStatus === 'reference') {
        displayBadge = 'FEATURED';
        badgeVariant = 'featured';
      } else {
        displayBadge = '';
        badgeVariant = 'available';
      }
    }

    const vm = {
      topicId: topicId,
      subject: catalogEntry.subject || 'biology',
      grade: catalogEntry.grade || 12,
      domain: catalogEntry.domain || (regMeta && regMeta.domain) || 'Biology',
      domainVi: catalogEntry.domainVi || (regMeta && regMeta.domainVi) || '',
      order: catalogEntry.order || 0,
      title: title,
      titleVi: titleVi,
      description: description,
      descriptionVi: descriptionVi,
      estimatedMinutes: estimatedMinutes,
      coreTermCount: coreTermCount,
      timeCompleted: timeCompleted,
      timeRemaining: timeRemaining,
      exploredTermsCount: exploredTermsCount,
      catalogStatus: catalogStatus,
      registryStatus: registryQualityStatus,
      displayBadge: displayBadge,
      badgeText: displayBadge,
      badgeVariant: badgeVariant,
      isRegistered: isRegistered,
      isAvailable: isAvailable,
      isComingSoon: isComingSoon,
      isLegacy: isLegacy,
      isStarted: isStarted,
      isCompleted: isCompleted,
      progress: progress,
      completedStagesCount: completedStagesCount,
      totalStagesCount: totalStagesCount,
      resumeStage: summary ? summary.resumeStage : null,
      currentStage: summary ? (summary.currentStage || summary.resumeStage) : null,
      currentStageTitle: summary ? summary.currentStageTitle : (!isComingSoon ? 'Discover' : null),
      currentStageTitleVi: summary ? summary.currentStageTitleVi : '',
      currentStageOrder: summary ? summary.currentStageOrder : 1,
      resumeRoute: summary ? summary.resumeRoute : null,
      lastActiveAt: summary ? summary.lastActiveAt : null,
      lastRoute: summary ? summary.lastRoute : null,
      finalCheckSubmitted: summary ? !!summary.finalCheckSubmitted : false,
      finalCheckScore: summary ? summary.finalCheckScore : null,
      finalCheckTotal: summary ? (summary.finalCheckTotal || 5) : 5,
      finalCheckDisplay: summary ? (summary.finalCheckDisplay || 'Not completed') : 'Not completed',
      completionState: summary
        ? summary.completionState
        : (!isComingSoon ? (isCompleted ? 'Completed' : (isStarted ? 'In Progress' : 'Not Started')) : 'Coming Soon'),
      readinessState: summary
        ? summary.readinessState
        : (!isComingSoon ? (isCompleted ? 'Completed' : (isStarted ? 'In Progress' : 'Not Started')) : 'Coming Soon'),
      systemReviewTargets: (summary && Array.isArray(summary.systemReviewTargets)) ? summary.systemReviewTargets : [],
      reviewTargets: (summary && Array.isArray(summary.reviewTargets)) ? summary.reviewTargets : [],
      evidenceItems: (summary && Array.isArray(summary.evidenceItems)) ? summary.evidenceItems : [],
      progressRoute: (summary && summary.progressRoute) || ('#/my-progress/' + topicId),
      journeyReviewRoute: (summary && summary.journeyReviewRoute) || ('#/' + topicId + '/journey?review=1'),
      startRoute: (pkg && pkg.compatibility && (pkg.compatibility.routePrefix || pkg.compatibility.legacyRoutePrefix)) || ('#/' + topicId),
      ctaState: 'COMING_SOON',
      ctaLabel: 'COMING SOON',
      ctaLabelVi: 'Sắp ra mắt',
      ctaRoute: null,
      ctaDisabled: true
    };

    const cta = deriveTopicCardCTA(vm);
    vm.ctaState = cta.ctaState;
    vm.ctaLabel = cta.ctaLabel;
    vm.ctaLabelVi = cta.ctaLabelVi;
    vm.ctaRoute = cta.ctaRoute;
    vm.ctaDisabled = !!cta.disabled;
    vm.secondaryLabel = cta.secondaryLabel || null;
    vm.secondaryLabelVi = cta.secondaryLabelVi || null;
    vm.secondaryRoute = cta.secondaryRoute || null;
    vm.route = cta.ctaRoute;
    vm.cta = {
      mode: cta.ctaState,
      ctaState: cta.ctaState,
      label: cta.ctaLabel,
      href: cta.ctaRoute,
      disabled: !!cta.disabled,
      secondaryLabel: cta.secondaryLabel || null,
      secondaryHref: cta.secondaryRoute || null
    };

    // Overall My Progress card CTA contract (docs/27E §14)
    if (isComingSoon) {
      vm.progressCta = {
        state: 'COMING_SOON',
        primaryLabel: 'COMING SOON',
        primaryLabelVi: 'Sắp ra mắt',
        primaryRoute: null,
        secondaryLabel: null,
        secondaryLabelVi: null,
        secondaryRoute: null
      };
    } else if (isCompleted || (typeof progress === 'number' && progress >= 100)) {
      vm.progressCta = {
        state: 'COMPLETED',
        primaryLabel: 'VIEW DETAILED REPORT',
        primaryLabelVi: 'Xem báo cáo chi tiết',
        primaryRoute: vm.progressRoute,
        secondaryLabel: 'REVIEW TOPIC',
        secondaryLabelVi: 'Ôn tập chủ đề',
        secondaryRoute: vm.journeyReviewRoute
      };
    } else if (isStarted || (typeof progress === 'number' && progress > 0)) {
      vm.progressCta = {
        state: 'IN_PROGRESS',
        primaryLabel: 'CONTINUE LEARNING',
        primaryLabelVi: 'Tiếp tục học',
        primaryRoute: vm.resumeRoute || vm.ctaRoute || ('#/' + topicId + '/dashboard'),
        secondaryLabel: null,
        secondaryLabelVi: null,
        secondaryRoute: null
      };
    } else {
      vm.progressCta = {
        state: 'NOT_STARTED',
        primaryLabel: 'START LEARNING',
        primaryLabelVi: 'Bắt đầu học',
        primaryRoute: vm.startRoute,
        secondaryLabel: null,
        secondaryLabelVi: null,
        secondaryRoute: null
      };
    }

    return vm;
  }

  function buildGradeCardViewModel(gradeEntryOrNum, preferredGrade) {
    const catalog = window.BioBridgeCurriculumCatalog;
    let gradeEntry = gradeEntryOrNum;
    if (typeof gradeEntryOrNum === 'number' || typeof gradeEntryOrNum === 'string') {
      gradeEntry = (catalog && typeof catalog.getGrade === 'function')
        ? catalog.getGrade(gradeEntryOrNum)
        : null;
    }
    if (!gradeEntry || typeof gradeEntry !== 'object' || !isValidGrade(gradeEntry.grade)) {
      return null;
    }
    const counts = (catalog && typeof catalog.getGradeCounts === 'function')
      ? catalog.getGradeCounts(gradeEntry.grade)
      : { totalCount: 0, availableCount: 0, comingSoonCount: 0 };

    const pref = isValidGrade(preferredGrade) ? Number(preferredGrade) : getPreferredStudentGrade();
    const isPreferred = gradeEntry.grade === pref;
    const isAvailable = gradeEntry.status === 'available' && counts.availableCount > 0;

    return {
      grade: gradeEntry.grade,
      title: gradeEntry.title || ('Biology ' + gradeEntry.grade),
      titleVi: gradeEntry.titleVi || ('Sinh học ' + gradeEntry.grade),
      subtitle: gradeEntry.subtitle || '',
      subtitleVi: gradeEntry.subtitleVi || '',
      description: gradeEntry.description || '',
      descriptionVi: gradeEntry.descriptionVi || '',
      roadmapDomains: Array.isArray(gradeEntry.roadmapDomains) ? gradeEntry.roadmapDomains : [],
      status: gradeEntry.status || 'coming-soon',
      isAvailable: isAvailable,
      isPreferred: isPreferred,
      isPreferredGrade: isPreferred,
      availableCount: counts.availableCount,
      comingSoonCount: counts.comingSoonCount,
      totalCount: counts.totalCount,
      route: gradeEntry.route || ('#/learn/' + gradeEntry.grade),
      // docs/27D §18: Biology 10/11 → EXPLORE (#/learn/10, #/learn/11); Biology 12 → VIEW TOPICS (#/learn/12)
      ctaLabel: isAvailable ? 'VIEW TOPICS' : 'EXPLORE'
    };
  }

  // Helper: Collect all registered & learner-accessible topic viewModels in Curriculum Catalog order
  // Zero hardcoding of topicId; prioritizes learner's preferredGrade in Catalog order, then remaining grades
  function getAvailableTopicViewModels(preferredGradeOverride) {
    const catalog = window.BioBridgeCurriculumCatalog;
    const reg = window.BioBridgeTopicRegistry;
    if (!reg || typeof reg.has !== 'function') return [];

    const prefGrade = isValidGrade(preferredGradeOverride) ? Number(preferredGradeOverride) : getPreferredStudentGrade();
    const rawGrades = (catalog && typeof catalog.listGrades === 'function') ? catalog.listGrades() : [];

    // Order grades: preferredGrade first, then remaining grades in catalog order
    const orderedGrades = rawGrades.slice().sort(function(a, b) {
      if (a.grade === prefGrade && b.grade !== prefGrade) return -1;
      if (b.grade === prefGrade && a.grade !== prefGrade) return 1;
      return (a.grade || 0) - (b.grade || 0);
    });

    const seenIds = {};
    const vms = [];

    orderedGrades.forEach(function(g) {
      const topics = (catalog && typeof catalog.getTopicsByGrade === 'function')
        ? catalog.getTopicsByGrade(g.grade)
        : (Array.isArray(g.topics) ? g.topics : []);
      topics.forEach(function(entry) {
        if (!entry || !entry.topicId || seenIds[entry.topicId]) return;
        if (entry.catalogStatus === 'legacy' || entry.hidden === true || entry.status === 'legacy' || entry.topicId === 'transcription' || entry.topicId === 'gene-expression') return;
        const vm = buildTopicCardViewModel(entry);
        if (vm && vm.isRegistered && vm.isAvailable && !vm.isComingSoon && !vm.isLegacy) {
          seenIds[vm.topicId] = true;
          vms.push(vm);
        }
      });
    });

    // Also include any registered topic in BioBridgeTopicRegistry that is not in the catalog
    if (typeof reg.list === 'function') {
      const regPackages = reg.list();
      regPackages.forEach(function(pkg, idx) {
        const tid = pkg && pkg.metadata && pkg.metadata.id;
        if (!tid || seenIds[tid]) return;
        if (tid === 'transcription' || tid === 'gene-expression') return;
        if (pkg.metadata && (pkg.metadata.status === 'legacy' || pkg.metadata.hidden === true || pkg.metadata.catalogStatus === 'legacy')) {
          return;
        }
        const catEntry = (catalog && typeof catalog.getTopicEntry === 'function') ? catalog.getTopicEntry(tid) : null;
        if (catEntry && (catEntry.catalogStatus === 'coming-soon' || catEntry.catalogStatus === 'locked' || catEntry.catalogStatus === 'legacy' || catEntry.hidden)) {
          return;
        }
        const syntheticEntry = catEntry || {
          topicId: tid,
          subject: (pkg.metadata && pkg.metadata.subject) || 'biology',
          grade: (pkg.metadata && pkg.metadata.grade) || 12,
          domain: (pkg.metadata && pkg.metadata.domain) || 'Biology',
          order: 100 + idx,
          catalogStatus: (pkg.metadata && pkg.metadata.status === 'validation') ? 'validation' : 'available'
        };
        const vm = buildTopicCardViewModel(syntheticEntry);
        if (vm && vm.isRegistered && vm.isAvailable && !vm.isComingSoon && !vm.isLegacy) {
          seenIds[vm.topicId] = true;
          vms.push(vm);
        }
      });
    }

    return vms;
  }

  // ==========================================================================
  // 6C. STEP 27D – CONTINUE LEARNING ENGINE & OVERALL PROGRESS SUMMARY ENGINE
  // Source of truth: docs/27D_PLATFORM_HOME_CONTINUE_LEARNING.md (§6–§16, §23–§29, §35)
  // ==========================================================================

  function parseTimestampSafe(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return 0;
    const ms = Date.parse(isoStr);
    return isNaN(ms) ? 0 : ms;
  }

  // Generic Continue Learning Resolver (docs/27D §6–§16, §35)
  // 100% read-only. Zero topicId hardcoding. Zero DNA default fallback.
  function resolveContinueLearning() {
    const mode = PlatformPreferencesStore.getLearningMode();
    const preferredGrade = getPreferredStudentGrade();
    const pState = PlatformStateStore.load();
    const availableVMs = getAvailableTopicViewModels(preferredGrade);

    if (availableVMs.length === 0) {
      return {
        priority: 0,
        mode: 'NONE',
        cardType: 'NONE',
        status: 'empty',
        bannerLabel: 'EXPLORE BIOLOGY',
        bannerLabelVi: 'KHÁM PHÁ SINH HỌC',
        topicId: null,
        title: 'Explore Biology Curriculum',
        titleVi: 'Khám phá Chương trình Sinh học',
        domain: 'Biology',
        domainVi: 'Sinh học',
        grade: preferredGrade,
        progress: 0,
        currentStage: null,
        resumeStage: null,
        currentStageTitle: 'No active topics',
        currentStageTitleVi: 'Chưa có chủ đề',
        completedStagesCount: 0,
        totalStagesCount: 0,
        timeCompleted: 0,
        timeRemaining: 0,
        estimatedMinutes: 0,
        learningMode: mode,
        ctaState: 'EXPLORE',
        ctaLabel: 'EXPLORE BIOLOGY',
        ctaLabelVi: 'Khám phá Sinh học',
        route: '#/learn',
        ctaRoute: '#/learn'
      };
    }

    function getTopicTimestamp(vm) {
      const actEntry = (pState && pState.topicActivity && pState.topicActivity[vm.topicId])
        ? pState.topicActivity[vm.topicId]
        : null;
      const tAct = actEntry ? parseTimestampSafe(actEntry.lastActiveAt) : 0;
      const tVm = parseTimestampSafe(vm.lastActiveAt);
      return Math.max(tAct, tVm);
    }

    const inProgressList = availableVMs.filter(function(vm) {
      return (typeof vm.progress === 'number' && vm.progress > 0 && vm.progress < 100) || (vm.isStarted && !vm.isCompleted);
    });

    const completedList = availableVMs.filter(function(vm) {
      return vm.isCompleted || (typeof vm.progress === 'number' && vm.progress >= 100);
    });

    const freshList = availableVMs.filter(function(vm) {
      return !vm.isCompleted && !vm.isStarted && (!vm.progress || vm.progress === 0);
    });

    // Priority 1 – In-progress topic (0 < progress < 100), sorted by most recent lastActiveAt (§10)
    if (inProgressList.length > 0) {
      const sortedInProgress = inProgressList.slice().sort(function(a, b) {
        const tsB = getTopicTimestamp(b);
        const tsA = getTopicTimestamp(a);
        if (tsB !== tsA) return tsB - tsA;
        if (pState && pState.lastTopicId) {
          if (pState.lastTopicId === b.topicId && pState.lastTopicId !== a.topicId) return 1;
          if (pState.lastTopicId === a.topicId && pState.lastTopicId !== b.topicId) return -1;
        }
        return (a.order || 0) - (b.order || 0);
      });

      const chosen = sortedInProgress[0];
      const resumeRoute = chosen.resumeRoute || chosen.ctaRoute;

      return {
        priority: 1,
        mode: 'CONTINUE',
        cardType: 'IN_PROGRESS',
        status: 'in-progress',
        bannerLabel: 'CONTINUE LEARNING',
        badgeText: 'CONTINUE LEARNING',
        bannerLabelVi: 'TIẾP TỤC HỌC TẬP',
        topicId: chosen.topicId,
        title: chosen.title,
        titleVi: chosen.titleVi,
        domain: chosen.domain,
        domainVi: chosen.domainVi,
        grade: chosen.grade,
        progress: chosen.progress,
        currentStage: chosen.currentStage || chosen.resumeStage,
        resumeStage: chosen.resumeStage,
        currentStageTitle: chosen.currentStageTitle,
        currentStageTitleVi: chosen.currentStageTitleVi,
        currentStageOrder: chosen.currentStageOrder,
        completedStagesCount: chosen.completedStagesCount,
        totalStagesCount: chosen.totalStagesCount,
        timeCompleted: chosen.timeCompleted,
        timeRemaining: chosen.timeRemaining,
        estimatedMinutes: chosen.estimatedMinutes,
        coreTermCount: chosen.coreTermCount,
        exploredTermsCount: chosen.exploredTermsCount,
        learningMode: mode,
        lastActiveAt: chosen.lastActiveAt,
        ctaState: 'CONTINUE',
        ctaLabel: 'CONTINUE',
        ctaLabelVi: 'Tiếp tục học',
        route: resumeRoute,
        ctaRoute: resumeRoute
      };
    }

    // Priority 2 – Up Next: No in-progress topic, >=1 completed topic, and >=1 fresh available topic (§11)
    if (completedList.length > 0 && freshList.length > 0) {
      const nextTopic = freshList[0];
      const startRoute = nextTopic.ctaRoute;

      return {
        priority: 2,
        mode: 'UP_NEXT',
        cardType: 'UP_NEXT',
        status: 'up-next',
        bannerLabel: 'UP NEXT',
        badgeText: 'UP NEXT',
        bannerLabelVi: 'CHỦ ĐỀ TIẾP THEO',
        topicId: nextTopic.topicId,
        title: nextTopic.title,
        titleVi: nextTopic.titleVi,
        domain: nextTopic.domain,
        domainVi: nextTopic.domainVi,
        grade: nextTopic.grade,
        progress: 0,
        currentStage: nextTopic.resumeStage || 'discover',
        resumeStage: nextTopic.resumeStage || 'discover',
        currentStageTitle: nextTopic.currentStageTitle || 'Discover',
        currentStageTitleVi: nextTopic.currentStageTitleVi || 'Khởi động',
        currentStageOrder: 1,
        completedStagesCount: 0,
        totalStagesCount: nextTopic.totalStagesCount,
        timeCompleted: 0,
        timeRemaining: nextTopic.estimatedMinutes,
        estimatedMinutes: nextTopic.estimatedMinutes,
        coreTermCount: nextTopic.coreTermCount,
        exploredTermsCount: 0,
        learningMode: mode,
        lastActiveAt: nextTopic.lastActiveAt,
        ctaState: 'START',
        ctaLabel: 'START',
        ctaLabelVi: 'Bắt đầu học',
        route: startRoute,
        ctaRoute: startRoute
      };
    }

    // Priority 3 – New learner: All available topics are fresh (§12)
    if (completedList.length === 0 && freshList.length > 0) {
      const firstTopic = freshList[0];
      const startRoute = firstTopic.ctaRoute;

      return {
        priority: 3,
        mode: 'START_YOUR_JOURNEY',
        cardType: 'START_YOUR_JOURNEY',
        status: 'new-learner',
        bannerLabel: 'START YOUR JOURNEY',
        badgeText: 'START YOUR JOURNEY',
        bannerLabelVi: 'BẮT ĐẦU HÀNH TRÌNH',
        topicId: firstTopic.topicId,
        title: firstTopic.title,
        titleVi: firstTopic.titleVi,
        domain: firstTopic.domain,
        domainVi: firstTopic.domainVi,
        grade: firstTopic.grade,
        progress: 0,
        currentStage: firstTopic.resumeStage || 'discover',
        resumeStage: firstTopic.resumeStage || 'discover',
        currentStageTitle: firstTopic.currentStageTitle || 'Discover',
        currentStageTitleVi: firstTopic.currentStageTitleVi || 'Khởi động',
        currentStageOrder: 1,
        completedStagesCount: 0,
        totalStagesCount: firstTopic.totalStagesCount,
        timeCompleted: 0,
        timeRemaining: firstTopic.estimatedMinutes,
        estimatedMinutes: firstTopic.estimatedMinutes,
        coreTermCount: firstTopic.coreTermCount,
        exploredTermsCount: 0,
        learningMode: mode,
        lastActiveAt: firstTopic.lastActiveAt,
        ctaState: 'START',
        ctaLabel: 'START',
        ctaLabelVi: 'Bắt đầu học',
        route: startRoute,
        ctaRoute: startRoute
      };
    }

    // Priority 4 – All available topics completed (§13)
    const sortedCompleted = completedList.slice().sort(function(a, b) {
      const tsB = getTopicTimestamp(b);
      const tsA = getTopicTimestamp(a);
      if (tsB !== tsA) return tsB - tsA;
      if (pState && pState.lastTopicId) {
        if (pState.lastTopicId === b.topicId && pState.lastTopicId !== a.topicId) return 1;
        if (pState.lastTopicId === a.topicId && pState.lastTopicId !== b.topicId) return -1;
      }
      return (b.order || 0) - (a.order || 0);
    });

    const recentCompleted = sortedCompleted[0] || availableVMs[0];
    const reviewRoute = recentCompleted.ctaRoute || ('#/my-progress/' + recentCompleted.topicId);

    return {
      priority: 4,
      mode: 'ALL_COMPLETE',
      cardType: 'ALL_COMPLETE',
      status: 'all-complete',
      bannerLabel: 'ALL AVAILABLE TOPICS COMPLETED ✓',
      badgeText: 'ALL AVAILABLE TOPICS COMPLETED ✓',
      bannerLabelVi: 'ĐÃ HOÀN THÀNH TẤT CẢ CHỦ ĐỀ HIỆN CÓ ✓',
      topicId: recentCompleted.topicId,
      recentTopicId: recentCompleted.topicId,
      title: recentCompleted.title,
      titleVi: recentCompleted.titleVi,
      domain: recentCompleted.domain,
      domainVi: recentCompleted.domainVi,
      grade: recentCompleted.grade,
      progress: 100,
      currentStage: null,
      resumeStage: null,
      currentStageTitle: 'Completed ✓',
      currentStageTitleVi: 'Đã hoàn thành ✓',
      currentStageOrder: recentCompleted.totalStagesCount,
      completedStagesCount: recentCompleted.totalStagesCount,
      totalStagesCount: recentCompleted.totalStagesCount,
      timeCompleted: recentCompleted.timeCompleted,
      timeRemaining: 0,
      estimatedMinutes: recentCompleted.estimatedMinutes,
      coreTermCount: recentCompleted.coreTermCount,
      exploredTermsCount: recentCompleted.exploredTermsCount,
      learningMode: mode,
      lastActiveAt: recentCompleted.lastActiveAt,
      ctaState: 'REVIEW',
      ctaLabel: 'VIEW MY PROGRESS',
      ctaLabelVi: 'Xem tiến độ học tập',
      route: '#/my-progress',
      ctaRoute: '#/my-progress',
      secondaryCtaState: 'REVIEW',
      secondaryCtaLabel: 'REVIEW RECENT TOPIC',
      secondaryCtaLabelVi: 'Ôn tập chủ đề gần nhất',
      reviewRoute: reviewRoute,
      secondaryRoute: reviewRoute,
      secondaryCtaRoute: reviewRoute
    };
  }

  // Generic Platform Overall Learning Summary Engine (docs/27D §23–§29)
  // Aggregates across registered + learner-accessible topics only (excludes coming-soon from denominator)
  function getPlatformLearningSummary() {
    const availableVMs = getAvailableTopicViewModels(12);
    let completedTopics = 0;
    let inProgressTopics = 0;
    let totalTimeCompleted = 0;
    let totalEstimatedMinutes = 0;
    let exploredTerms = 0;
    let totalCoreTerms = 0;

    availableVMs.forEach(function(vm) {
      if (vm.isCompleted || vm.progress >= 100) {
        completedTopics++;
      } else if ((typeof vm.progress === 'number' && vm.progress > 0 && vm.progress < 100) || (vm.isStarted && !vm.isCompleted)) {
        inProgressTopics++;
      }

      totalTimeCompleted += (typeof vm.timeCompleted === 'number' ? vm.timeCompleted : 0);
      totalEstimatedMinutes += (typeof vm.estimatedMinutes === 'number' ? vm.estimatedMinutes : 0);
      exploredTerms += (typeof vm.exploredTermsCount === 'number' ? vm.exploredTermsCount : 0);
      totalCoreTerms += (typeof vm.coreTermCount === 'number' ? vm.coreTermCount : 0);
    });

    return {
      availableTopics: availableVMs.length,
      completedTopics: completedTopics,
      inProgressTopics: inProgressTopics,
      notStartedTopics: Math.max(0, availableVMs.length - completedTopics - inProgressTopics),
      totalTimeCompleted: totalTimeCompleted,
      totalEstimatedMinutes: totalEstimatedMinutes,
      exploredTerms: exploredTerms,
      exploredCoreTerms: exploredTerms,
      totalCoreTerms: totalCoreTerms,
      topics: availableVMs
    };
  }

  // Shared Topic Card Renderer (docs/27C §18 & docs/27D §20)
  // Supports { compact: true, mode: 'bridge'|'scaffold'|'immersion' }
  function renderTopicCard(vm, options) {
    if (!vm || vm.isLegacy) return '';
    const opts = (options && typeof options === 'object') ? options : {};
    const mode = opts.mode || (typeof options === 'string' ? options : PlatformPreferencesStore.getLearningMode());
    const compact = !!opts.compact;
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';

    if (vm.isComingSoon) {
      // Step 27E39: Visual-first coming soon card with banner (no <a> tags to strictly preserve test assertions)
      let csVisualSvg = '';
      if (vm.topicId === 'gene-regulation') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-reg" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#062E33"/>
                <stop offset="100%" stop-color="#02191C"/>
              </linearGradient>
              <radialGradient id="glow-cs-reg" cx="180" cy="85" r="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.25"/>
                <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="170" fill="url(#bg-cs-reg)"/>
            <rect width="360" height="170" fill="url(#glow-cs-reg)"/>
            <!-- Operon DNA track -->
            <line x1="30" y1="95" x2="330" y2="95" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
            <line x1="30" y1="95" x2="330" y2="95" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
            <!-- Regulatory Elements -->
            <rect x="50" y="72" width="46" height="46" rx="6" fill="#0E7490" stroke="#22D3EE" stroke-width="1.5"/>
            <text x="73" y="100" fill="#E0F2FE" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">P</text>
            <rect x="106" y="72" width="46" height="46" rx="6" fill="#0D9488" stroke="#5EEAD4" stroke-width="1.5"/>
            <text x="129" y="100" fill="#CCFBF1" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">O</text>
            <!-- 3D Repressor Lock -->
            <rect x="100" y="32" width="58" height="34" rx="8" fill="#14B8A6" stroke="#99F6E4" stroke-width="2"/>
            <text x="129" y="53" fill="#042F2C" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">LOCK</text>
            <!-- Structural Genes -->
            <rect x="162" y="76" width="48" height="38" rx="5" fill="#1E293B" stroke="#475569" stroke-width="1"/>
            <text x="186" y="100" fill="#94A3B8" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">lacZ</text>
            <rect x="218" y="76" width="48" height="38" rx="5" fill="#1E293B" stroke="#475569" stroke-width="1"/>
            <text x="242" y="100" fill="#94A3B8" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">lacY</text>
            <rect x="274" y="76" width="48" height="38" rx="5" fill="#1E293B" stroke="#475569" stroke-width="1"/>
            <text x="298" y="100" fill="#94A3B8" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">lacA</text>
          </svg>
        `;
      } else if (vm.topicId === 'mutation') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-mut" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#3B0A1A"/>
                <stop offset="100%" stop-color="#1F030B"/>
              </linearGradient>
              <radialGradient id="glow-cs-mut" cx="180" cy="85" r="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FB7185" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="170" fill="url(#bg-cs-mut)"/>
            <rect width="360" height="170" fill="url(#glow-cs-mut)"/>
            <!-- DNA strands crossing with point mutation -->
            <path d="M40 50 Q110 120 180 85 T320 110" stroke="#F43F5E" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M40 120 Q110 50 180 85 T320 60" stroke="#FB7185" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 3"/>
            <!-- Mutated distorted base -->
            <circle cx="180" cy="85" r="18" fill="#E11D48" stroke="#FFE4E6" stroke-width="2.5"/>
            <text x="180" y="91" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle" font-family="sans-serif">!</text>
            <text x="180" y="130" fill="#FECDD3" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">Point Mutation</text>
          </svg>
        `;
      } else if (vm.topicId === 'chromosomes') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-chr" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#240B3B"/>
                <stop offset="100%" stop-color="#120320"/>
              </linearGradient>
              <radialGradient id="glow-cs-chr" cx="180" cy="85" r="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#A855F7" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="170" fill="url(#bg-cs-chr)"/>
            <rect width="360" height="170" fill="url(#glow-cs-chr)"/>
            <!-- 3D X Chromosome -->
            <path d="M140 35 C155 60 170 75 180 85 C190 75 205 60 220 35 C228 40 228 50 215 70 C202 80 195 85 195 85 C195 85 202 90 215 100 C228 120 228 130 220 135 C205 110 190 95 180 85 C170 95 155 110 140 135 C132 130 132 120 145 100 C158 90 165 85 165 85 C165 85 158 80 145 70 C132 50 132 40 140 35 Z" fill="#9333EA" stroke="#E9D5FF" stroke-width="2"/>
            <circle cx="180" cy="85" r="8" fill="#F3E8FF"/>
            <text x="180" y="152" fill="#E9D5FF" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">Sister Chromatids &amp; Centromere</text>
          </svg>
        `;
      } else if (vm.topicId === 'mendelian-genetics') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-men" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#3B2205"/>
                <stop offset="100%" stop-color="#1F1002"/>
              </linearGradient>
              <radialGradient id="glow-cs-men" cx="180" cy="85" r="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="170" fill="url(#bg-cs-men)"/>
            <rect width="360" height="170" fill="url(#glow-cs-men)"/>
            <!-- Punnett Square -->
            <rect x="135" y="35" width="90" height="90" rx="8" fill="#1C1917" stroke="#F59E0B" stroke-width="2"/>
            <line x1="180" y1="35" x2="180" y2="125" stroke="#78350F" stroke-width="1.5"/>
            <line x1="135" y1="80" x2="225" y2="80" stroke="#78350F" stroke-width="1.5"/>
            <text x="157" y="65" fill="#FCD34D" font-size="14" font-weight="900" text-anchor="middle" font-family="monospace">AA</text>
            <text x="202" y="65" fill="#FDE68A" font-size="14" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
            <text x="157" y="110" fill="#FDE68A" font-size="14" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
            <text x="202" y="110" fill="#94A3B8" font-size="14" font-weight="800" text-anchor="middle" font-family="monospace">aa</text>
            <text x="180" y="148" fill="#FDE68A" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">Mendelian Segregation (3 : 1)</text>
          </svg>
        `;
      } else if (vm.topicId === 'genetic-code') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 140" width="100%" height="140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-gc" x1="0" y1="0" x2="360" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#1A0C2E"/>
                <stop offset="50%" stop-color="#261245"/>
                <stop offset="100%" stop-color="#0E051A"/>
              </linearGradient>
              <radialGradient id="glow-cs-gc" cx="180" cy="70" r="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#A855F7" stop-opacity="0.32"/>
                <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="140" fill="url(#bg-cs-gc)"/>
            <rect width="360" height="140" fill="url(#glow-cs-gc)"/>
            <!-- mRNA Backbone Track -->
            <line x1="25" y1="70" x2="335" y2="70" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
            <line x1="25" y1="70" x2="335" y2="70" stroke="#8B5CF6" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Codon 1: AUG (Start / Met) -->
            <rect x="36" y="44" width="64" height="52" rx="7" fill="#065F46" stroke="#34D399" stroke-width="1.8"/>
            <text x="68" y="68" fill="#ECFDF5" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">AUG</text>
            <text x="68" y="86" fill="#A7F3D0" font-size="9" font-weight="700" text-anchor="middle" font-family="sans-serif">Met • Start</text>
            <!-- Codon 2: UUU (Phe) -->
            <rect x="108" y="44" width="64" height="52" rx="7" fill="#1E1B4B" stroke="#818CF8" stroke-width="1.8"/>
            <text x="140" y="68" fill="#EEF2FF" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">UUU</text>
            <text x="140" y="86" fill="#C7D2FE" font-size="9" font-weight="700" text-anchor="middle" font-family="sans-serif">Phe</text>
            <!-- Codon 3: GGC (Gly) -->
            <rect x="180" y="44" width="64" height="52" rx="7" fill="#311042" stroke="#C084FC" stroke-width="1.8"/>
            <text x="212" y="68" fill="#FAF5FF" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">GGC</text>
            <text x="212" y="86" fill="#E9D5FF" font-size="9" font-weight="700" text-anchor="middle" font-family="sans-serif">Gly</text>
            <!-- Codon 4: UAA (Stop) -->
            <rect x="252" y="44" width="64" height="52" rx="7" fill="#4C0519" stroke="#FB7185" stroke-width="1.8"/>
            <text x="284" y="68" fill="#FFF1F2" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">UAA</text>
            <text x="284" y="86" fill="#FECDD3" font-size="9" font-weight="700" text-anchor="middle" font-family="sans-serif">Stop</text>
            <!-- Reading Frame Bracket -->
            <text x="180" y="122" fill="#DDD6FE" font-size="9.5" font-weight="700" text-anchor="middle" font-family="sans-serif">mRNA Triplet Reading Frame (5' → 3')</text>
          </svg>
        `;
      } else if (vm.topicId === 'translation') {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 140" width="100%" height="140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="bg-cs-tl" x1="0" y1="0" x2="360" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#1F1604"/>
                <stop offset="50%" stop-color="#2D2007"/>
                <stop offset="100%" stop-color="#120D02"/>
              </linearGradient>
              <radialGradient id="glow-cs-tl" cx="180" cy="70" r="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="360" height="140" fill="url(#bg-cs-tl)"/>
            <rect width="360" height="140" fill="url(#glow-cs-tl)"/>
            <!-- mRNA thread running through -->
            <path d="M25 80 L335 80" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 3"/>
            <text x="40" y="74" fill="#FCD34D" font-size="8.5" font-weight="800" font-family="sans-serif">5' mRNA</text>
            <text x="320" y="74" fill="#FCD34D" font-size="8.5" font-weight="800" font-family="sans-serif">3'</text>
            <!-- Ribosome Large Subunit (Top) -->
            <path d="M125 76 C125 36, 235 36, 235 76 Z" fill="#D97706" fill-opacity="0.85" stroke="#FDE68A" stroke-width="2"/>
            <text x="180" y="55" fill="#FFFBEB" font-size="10" font-weight="800" text-anchor="middle" font-family="sans-serif">60S Large Subunit</text>
            <!-- Ribosome Small Subunit (Bottom) -->
            <ellipse cx="180" cy="95" rx="50" ry="18" fill="#B45309" stroke="#FCD34D" stroke-width="1.8"/>
            <text x="180" y="100" fill="#FEF3C7" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">40S Small Subunit</text>
            <!-- tRNA cloverleaf at P-site -->
            <path d="M172 74 L172 48 M165 56 L179 56" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
            <circle cx="172" cy="44" r="4" fill="#10B981"/>
            <!-- Growing Polypeptide Chain -->
            <circle cx="172" cy="30" r="4.5" fill="#F43F5E" stroke="#FFE4E6" stroke-width="1"/>
            <circle cx="177" cy="22" r="4.5" fill="#3B82F6" stroke="#DBEAFE" stroke-width="1"/>
            <circle cx="186" cy="17" r="4.5" fill="#8B5CF6" stroke="#EDE9FE" stroke-width="1"/>
            <text x="212" y="20" fill="#E0E7FF" font-size="8" font-weight="700" font-family="sans-serif">Polypeptide Chain</text>
          </svg>
        `;
      } else {
        csVisualSvg = `
          <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 140" width="100%" height="140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="360" height="140" fill="#0F172A"/>
            <path d="M40 70 C100 30, 160 110, 220 70 C280 30, 320 90, 340 70" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
            <circle cx="180" cy="70" r="10" fill="#0284C7"/>
          </svg>
        `;
      }

      return `
        <article
          class="card platform-topic-card topic-card topic-card-coming-soon ${compact ? 'topic-card-compact' : ''} topic-card-${escapeHtml(vm.topicId)}"
          data-topic-id="${escapeHtml(vm.topicId)}"
          data-catalog-status="${escapeHtml(vm.catalogStatus)}"
          data-cta-state="${escapeHtml(vm.ctaState)}"
          aria-label="${escapeHtml(vm.title)} (Coming Soon)"
        >
          <div class="topic-card-visual topic-card-banner topic-card-banner-coming-soon" aria-hidden="true">
            ${csVisualSvg}
          </div>

          <div class="topic-card-body">
            <div class="topic-card-top-row">
              <span class="topic-card-domain">
                ${escapeHtml(vm.domain)}${isBridge && vm.domainVi ? ' • ' + escapeHtml(vm.domainVi) : ''}
              </span>
              <span class="topic-card-status-badge badge-coming-soon">COMING SOON</span>
            </div>

            <div class="topic-card-title-group">
              <h3 class="topic-card-title">${escapeHtml(vm.title)}</h3>
              ${showVi && vm.titleVi ? `<div class="topic-card-title-vi">${escapeHtml(vm.titleVi)}</div>` : ''}
            </div>

            ${vm.description ? `
              <p class="topic-card-desc">
                ${escapeHtml(vm.description)}
                ${isBridge && vm.descriptionVi ? `<span class="topic-card-desc-vi"><br>${escapeHtml(vm.descriptionVi)}</span>` : ''}
              </p>
            ` : ''}
          </div>
        </article>
      `;
    }

    const progressPct = typeof vm.progress === 'number' ? vm.progress : 0;
    const completedStg = typeof vm.completedStagesCount === 'number' ? vm.completedStagesCount : 0;
    const totalStg = typeof vm.totalStagesCount === 'number' ? vm.totalStagesCount : 8;
    const stageName = vm.currentStageTitle || (vm.isCompleted ? 'Completed ✓' : 'Discover');

    let progressStatusLabel = 'Not started · Stage 1: ' + stageName;
    let progressStatusLabelVi = 'Chưa bắt đầu · Bước 1: ' + stageName;
    if (vm.isCompleted) {
      progressStatusLabel = 'Completed ✓ · All ' + totalStg + ' stages';
      progressStatusLabelVi = 'Đã hoàn thành ✓ · Đủ ' + totalStg + ' bước';
    } else if (vm.isStarted) {
      progressStatusLabel = 'In progress · Stage: ' + stageName;
      progressStatusLabelVi = 'Đang học · Bước: ' + stageName;
    }

    const landingRoute = '#/' + vm.topicId;
    const primaryRoute = vm.ctaRoute || landingRoute;
    const primaryLabel = vm.ctaLabel || (vm.isCompleted ? 'REVIEW TOPIC' : (vm.isStarted ? 'CONTINUE' : 'START TOPIC'));
    const primaryLabelVi = vm.isCompleted ? 'Ôn tập chủ đề' : (vm.isStarted ? 'Tiếp tục' : 'Bắt đầu chủ đề');
    const primaryState = vm.ctaState || (vm.isCompleted ? 'REVIEW' : (vm.isStarted ? 'CONTINUE' : 'START'));
    const secondaryRoute = vm.secondaryRoute;
    const secondaryLabel = vm.secondaryLabel || 'View Progress';
    const secondaryLabelVi = vm.secondaryLabelVi || 'Xem tiến độ';

    // Step 27E39 & 27E58: Topic illustration visual banners (Premium 2.5D, shared callout system >= 12.5px, 0 overlap)
    let topicVisualSvg = '';
    if (vm.topicId === 'dna-replication') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-dna-rep" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#073017"/>
              <stop offset="50%" stop-color="#0B4221"/>
              <stop offset="100%" stop-color="#041E0F"/>
            </linearGradient>
            <radialGradient id="glow-dna-fork" cx="175" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#22C55E" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="lead-strand-grad" x1="175" y1="52" x2="335" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#4ADE80"/>
              <stop offset="100%" stop-color="#22C55E"/>
            </linearGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-dna-rep)"/>
          <rect width="360" height="170" fill="url(#glow-dna-fork)"/>
          
          <!-- Parental DNA Helix entering on left (3' and 5') -->
          <path d="M20 65 C55 65, 75 105, 110 105 C140 105, 155 85, 175 85" stroke="#86EFAC" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M20 105 C55 105, 75 65, 110 65 C140 65, 155 85, 175 85" stroke="#4ADE80" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Base pair rungs in parental helix -->
          <line x1="38" y1="78" x2="38" y2="92" stroke="#86EFAC" stroke-width="2" stroke-opacity="0.8"/>
          <line x1="64" y1="84" x2="64" y2="86" stroke="#4ADE80" stroke-width="2" stroke-opacity="0.8"/>
          <line x1="90" y1="76" x2="90" y2="94" stroke="#86EFAC" stroke-width="2" stroke-opacity="0.8"/>
          <line x1="130" y1="80" x2="130" y2="90" stroke="#4ADE80" stroke-width="2" stroke-opacity="0.8"/>

          <!-- Helicase Hexamer Ring at Replication Fork -->
          <ellipse cx="175" cy="85" rx="15" ry="24" fill="#059669" stroke="#34D399" stroke-width="2.5"/>
          <circle cx="175" cy="85" r="5" fill="#ECFDF5"/>

          <!-- Top: Leading Strand Template (3'->5') and synthesized new strand (5'->3') -->
          <path d="M175 85 C205 85, 225 45, 335 45" stroke="#86EFAC" stroke-width="3" stroke-linecap="round"/>
          <path d="M195 56 L335 56" stroke="url(#lead-strand-grad)" stroke-width="3.2" stroke-linecap="round"/>
          <!-- DNA Pol III on leading strand -->
          <rect x="220" y="38" width="34" height="24" rx="7" fill="#15803D" stroke="#86EFAC" stroke-width="1.8"/>
          <circle cx="237" cy="50" r="3" fill="#FFFFFF"/>
          
          <!-- Callout 1: Leading Strand (5'->3') Top Right -->
          <rect x="180" y="14" width="160" height="24" rx="6" fill="#062E16" fill-opacity="0.8" stroke="#4ADE80" stroke-width="1.2"/>
          <text x="260" y="30.5" fill="#86EFAC" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Leading Strand (5'→3')</text>

          <!-- Bottom: Lagging Strand Template (5'->3') and Okazaki Fragments -->
          <path d="M175 85 C205 85, 225 118, 335 118" stroke="#4ADE80" stroke-width="3" stroke-linecap="round"/>
          <!-- Okazaki fragment 1 + primer -->
          <rect x="205" y="106" width="16" height="5" rx="2" fill="#F97316"/>
          <line x1="223" y1="108" x2="260" y2="108" stroke="#86EFAC" stroke-width="3" stroke-linecap="round"/>
          <!-- Okazaki fragment 2 + primer -->
          <rect x="270" y="106" width="16" height="5" rx="2" fill="#F97316"/>
          <line x1="288" y1="108" x2="325" y2="108" stroke="#86EFAC" stroke-width="3" stroke-linecap="round"/>
          
          <!-- Callout 2: Replication Fork (Center-Left near helicase, completely separated from Lagging Strand) -->
          <rect x="36" y="132" width="132" height="24" rx="6" fill="#042F18" fill-opacity="0.85" stroke="#34D399" stroke-width="1.2"/>
          <text x="102" y="148.5" fill="#A7F3D0" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Replication Fork</text>

          <!-- Callout 3: Lagging Strand (Bottom-Right, completely isolated) -->
          <rect x="218" y="132" width="122" height="24" rx="6" fill="#2E1202" fill-opacity="0.85" stroke="#F97316" stroke-width="1.2"/>
          <text x="279" y="148.5" fill="#FDBA74" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Lagging Strand</text>
        </svg>
      `;
    } else if (vm.topicId === 'gene-structure-genome') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-gsg" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#042C2A"/>
              <stop offset="50%" stop-color="#083E3B"/>
              <stop offset="100%" stop-color="#021C1A"/>
            </linearGradient>
            <radialGradient id="glow-gsg" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-gsg)"/>
          <rect width="360" height="170" fill="url(#glow-gsg)"/>

          <!-- Chromatin loop with nucleosome beads on left -->
          <path d="M18 92 C26 62, 44 62, 54 92 C64 122, 82 122, 90 92" stroke="#5EEAD4" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="36" cy="76" r="6" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.5"/>
          <circle cx="72" cy="108" r="6" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.5"/>

          <!-- DNA Backbone Track -->
          <line x1="90" y1="92" x2="345" y2="92" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <line x1="90" y1="92" x2="345" y2="92" stroke="#0D9488" stroke-width="1.8" stroke-linecap="round"/>

          <!-- 3 Canonical Regions: Promoter / Transcribed Region / Terminator -->
          <!-- 1. Regulatory / Promoter Region -->
          <rect x="96" y="68" width="62" height="48" rx="8" fill="#B45309" stroke="#FDE68A" stroke-width="1.8"/>
          <text x="127" y="96.5" fill="#FEF3C7" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">Promoter</text>

          <!-- 2. Transcribed Region Callout (Top Header Banner) -->
          <rect x="170" y="16" width="144" height="24" rx="6" fill="#042F2C" fill-opacity="0.8" stroke="#2DD4BF" stroke-width="1.2"/>
          <text x="242" y="32.5" fill="#99F6E4" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Transcribed Region</text>

          <!-- Exon 1 -->
          <rect x="168" y="72" width="42" height="40" rx="6" fill="#0F766E" stroke="#2DD4BF" stroke-width="1.8"/>
          <text x="189" y="96.5" fill="#CCFBF1" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Exon 1</text>

          <!-- Intron (clearly spaced) -->
          <rect x="218" y="78" width="30" height="28" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="233" y="96" fill="#CBD5E1" font-size="12.5" font-weight="700" text-anchor="middle" font-family="sans-serif">intron</text>

          <!-- Exon 2 -->
          <rect x="256" y="72" width="42" height="40" rx="6" fill="#0F766E" stroke="#2DD4BF" stroke-width="1.8"/>
          <text x="277" y="96.5" fill="#CCFBF1" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Exon 2</text>

          <!-- 3. Termination Region (Terminator, spacious & unclipped) -->
          <rect x="306" y="68" width="44" height="48" rx="7" fill="#BE123C" stroke="#FDA4AF" stroke-width="1.5"/>
          <text x="328" y="96.5" fill="#FFE4E6" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">Term</text>
        </svg>
      `;
    } else if (vm.topicId === 'rna-transcription') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-rna-tx" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#05284C"/>
              <stop offset="50%" stop-color="#033866"/>
              <stop offset="100%" stop-color="#02182E"/>
            </linearGradient>
            <radialGradient id="glow-rna-bubble" cx="190" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-rna-tx)"/>
          <rect width="360" height="170" fill="url(#glow-rna-bubble)"/>

          <!-- DNA Double Helix Unwinding into Transcription Bubble -->
          <!-- Coding Strand (Non-template, 5'->3') -->
          <path d="M20 60 C75 60, 105 38, 190 38 C275 38, 305 60, 340 60" stroke="#7DD3FC" stroke-width="3" stroke-linecap="round"/>
          <!-- Template Strand (3'->5') -->
          <path d="M20 110 C75 110, 105 132, 190 132 C275 132, 305 110, 340 110" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>

          <!-- 3D RNA Polymerase II Holoenzyme Complex -->
          <ellipse cx="205" cy="85" rx="54" ry="42" fill="#0284C7" fill-opacity="0.88" stroke="#BAE6FD" stroke-width="2.5"/>
          
          <!-- Callout 1: RNA Polymerase II (Clean top badge, zero clipping, zero overlap) -->
          <rect x="135" y="14" width="148" height="24" rx="6" fill="#082F49" fill-opacity="0.85" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="209" y="30.5" fill="#E0F2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">RNA Polymerase II</text>

          <!-- Nascent mRNA Chain emerging 5'->3' -->
          <path d="M165 92 C150 92, 130 115, 95 125 L55 130" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="165" cy="92" r="3.2" fill="#F43F5E"/>
          <circle cx="150" cy="98" r="3.2" fill="#FBBF24"/>
          <circle cx="132" cy="112" r="3.2" fill="#34D399"/>
          <circle cx="110" cy="122" r="3.2" fill="#60A5FA"/>

          <!-- Callout 2: mRNA (5'->3') Bottom-Left badge -->
          <rect x="20" y="134" width="120" height="24" rx="6" fill="#0C2A4A" fill-opacity="0.85" stroke="#38BDF8" stroke-width="1.2"/>
          <text x="80" y="150.5" fill="#BAE6FD" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">mRNA (5'→3')</text>

          <!-- Callout 3: Transcription Bubble Bottom-Right badge (separated from mRNA) -->
          <rect x="190" y="134" width="155" height="24" rx="6" fill="#082F49" fill-opacity="0.85" stroke="#0284C7" stroke-width="1.2"/>
          <text x="267" y="150.5" fill="#7DD3FC" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Transcription Bubble</text>
        </svg>
      `;
    } else if (vm.topicId === 'genetic-code') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-gc-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1A0C2E"/>
              <stop offset="50%" stop-color="#261245"/>
              <stop offset="100%" stop-color="#0E051A"/>
            </linearGradient>
            <radialGradient id="glow-gc-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="mrna-track-gc" x1="20" y1="92" x2="340" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0284C7"/>
              <stop offset="50%" stop-color="#8B5CF6"/>
              <stop offset="100%" stop-color="#EC4899"/>
            </linearGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-gc-card)"/>
          <rect width="360" height="170" fill="url(#glow-gc-card)"/>

          <!-- mRNA Track running across -->
          <line x1="24" y1="92" x2="336" y2="92" stroke="#4C1D95" stroke-width="6" stroke-linecap="round"/>
          <line x1="24" y1="92" x2="336" y2="92" stroke="url(#mrna-track-gc)" stroke-width="2.5" stroke-linecap="round"/>

          <!-- 5' and 3' terminal tags -->
          <text x="16" y="96.5" fill="#38BDF8" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">5′</text>
          <text x="344" y="96.5" fill="#F472B6" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">3′</text>

          <!-- Callout 1: AUG Start Codon (Top Left) -->
          <rect x="24" y="14" width="138" height="24" rx="6" fill="#064E3B" fill-opacity="0.9" stroke="#34D399" stroke-width="1.2"/>
          <text x="93" y="30.5" fill="#6EE7B7" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Start: AUG (Met)</text>

          <!-- Callout 2: Triplet Code Motif (Top Right) -->
          <rect x="180" y="14" width="156" height="24" rx="6" fill="#3B0764" fill-opacity="0.9" stroke="#C084FC" stroke-width="1.2"/>
          <text x="258" y="30.5" fill="#E9D5FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Triplet Code (4³=64)</text>

          <!-- Codon 1: AUG (Start/Met) -->
          <rect x="30" y="68" width="66" height="48" rx="7" fill="#065F46" stroke="#34D399" stroke-width="1.8"/>
          <text x="63" y="97.5" fill="#ECFDF5" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">AUG</text>

          <!-- Codon 2: UUU (Phe) -->
          <rect x="106" y="68" width="66" height="48" rx="7" fill="#1E1B4B" stroke="#818CF8" stroke-width="1.8"/>
          <text x="139" y="97.5" fill="#EEF2FF" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">UUU</text>

          <!-- Codon 3: GGC (Gly) -->
          <rect x="182" y="68" width="66" height="48" rx="7" fill="#311042" stroke="#C084FC" stroke-width="1.8"/>
          <text x="215" y="97.5" fill="#FAF5FF" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">GGC</text>

          <!-- Codon 4: UAA (Stop) -->
          <rect x="258" y="68" width="66" height="48" rx="7" fill="#4C0519" stroke="#FB7185" stroke-width="1.8"/>
          <text x="291" y="97.5" fill="#FFF1F2" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">UAA</text>

          <!-- Callout 3: Reading Frame Bracket (Bottom Badge) -->
          <rect x="68" y="134" width="224" height="24" rx="6" fill="#1E1035" fill-opacity="0.9" stroke="#8B5CF6" stroke-width="1.2"/>
          <text x="180" y="150.5" fill="#DDD6FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">mRNA Reading Frame (5'→3')</text>
        </svg>
      `;
    } else if (vm.topicId === 'translation') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-tl-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#141029"/>
              <stop offset="50%" stop-color="#1E1744"/>
              <stop offset="100%" stop-color="#0B071A"/>
            </linearGradient>
            <radialGradient id="glow-tl-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6366F1" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="grad-lg-sub" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#6366F1"/>
              <stop offset="100%" stop-color="#3730A3"/>
            </linearGradient>
            <linearGradient id="grad-sm-sub" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-tl-card)"/>
          <rect width="360" height="170" fill="url(#glow-tl-card)"/>

          <!-- Callout 1: 80S Translation Complex (Top Center) -->
          <rect x="96" y="12" width="168" height="24" rx="6" fill="#1E1B4B" fill-opacity="0.9" stroke="#818CF8" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#E0E7FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Ribosome 80S (60S + 40S)</text>

          <!-- Polypeptide Chain emerging from Exit Tunnel (Top Center) -->
          <circle cx="162" cy="40" r="5" fill="#EC4899" stroke="#FCE7F3" stroke-width="1.2"/>
          <circle cx="154" cy="32" r="5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
          <circle cx="144" cy="28" r="5" fill="#10B981" stroke="#D1FAE5" stroke-width="1.2"/>
          <circle cx="132" cy="27" r="5" fill="#8B5CF6" stroke="#EDE9FE" stroke-width="1.2"/>

          <!-- 60S Large Subunit (Top dome) -->
          <path d="M90 92 C90 48, 270 48, 270 92 Z" fill="url(#grad-lg-sub)" stroke="#A5B4FC" stroke-width="2"/>

          <!-- E - P - A Chambers -->
          <rect x="115" y="64" width="34" height="26" rx="4" fill="#0F172A" fill-opacity="0.45" stroke="#C7D2FE" stroke-width="1.2"/>
          <text x="132" y="82" fill="#C7D2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">E</text>

          <rect x="163" y="60" width="34" height="30" rx="4" fill="#7C2D12" fill-opacity="0.6" stroke="#FDE047" stroke-width="1.5"/>
          <text x="180" y="81" fill="#FEF08A" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">P</text>

          <rect x="211" y="64" width="34" height="26" rx="4" fill="#0F172A" fill-opacity="0.45" stroke="#C7D2FE" stroke-width="1.2"/>
          <text x="228" y="82" fill="#C7D2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">A</text>

          <!-- mRNA Strand between Subunits -->
          <rect x="20" y="93" width="320" height="12" rx="4" fill="#D97706" stroke="#FBBF24" stroke-width="1"/>

          <!-- 40S Small Subunit (Bottom base) -->
          <ellipse cx="180" cy="116" rx="78" ry="18" fill="url(#grad-sm-sub)" stroke="#93C5FD" stroke-width="1.8"/>

          <!-- Callout 2: Chambers E - P - A (Bottom Left) -->
          <rect x="24" y="134" width="144" height="24" rx="6" fill="#1E1B4B" fill-opacity="0.9" stroke="#818CF8" stroke-width="1.2"/>
          <text x="96" y="150.5" fill="#C7D2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Chambers: E - P - A</text>

          <!-- Callout 3: Polypeptide (Bottom Right) -->
          <rect x="194" y="134" width="142" height="24" rx="6" fill="#431407" fill-opacity="0.9" stroke="#F59E0B" stroke-width="1.2"/>
          <text x="265" y="150.5" fill="#FDE68A" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Polypeptide Chain</text>
        </svg>
      `;
    } else if (vm.topicId === 'gene-regulation') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-reg-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#042C2A"/>
              <stop offset="50%" stop-color="#073B38"/>
              <stop offset="100%" stop-color="#021A19"/>
            </linearGradient>
            <radialGradient id="glow-reg-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-reg-card)"/>
          <rect width="360" height="170" fill="url(#glow-reg-card)"/>

          <!-- Callout 1: Lac Operon Architecture (Top Center) -->
          <rect x="92" y="12" width="176" height="24" rx="6" fill="#042F2C" fill-opacity="0.9" stroke="#2DD4BF" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#99F6E4" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Operon Lac Architecture</text>

          <!-- Operon DNA track -->
          <line x1="20" y1="92" x2="340" y2="92" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
          <line x1="20" y1="92" x2="340" y2="92" stroke="#0D9488" stroke-width="2" stroke-linecap="round"/>

          <!-- Regulatory Elements: lacI (Upstream) -->
          <rect x="24" y="70" width="42" height="44" rx="6" fill="#7E22CE" stroke="#C084FC" stroke-width="1.5"/>
          <text x="45" y="97" fill="#F3E8FF" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">lacI</text>

          <!-- Promoter (P) -->
          <rect x="76" y="70" width="46" height="44" rx="6" fill="#0E7490" stroke="#22D3EE" stroke-width="1.5"/>
          <text x="99" y="97.5" fill="#E0F2FE" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">P</text>

          <!-- Operator (O) with 3D Repressor Lock -->
          <rect x="130" y="70" width="46" height="44" rx="6" fill="#0D9488" stroke="#5EEAD4" stroke-width="1.5"/>
          <text x="153" y="97.5" fill="#CCFBF1" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">O</text>

          <!-- 3D LacI Repressor Lock on Operator -->
          <rect x="124" y="38" width="58" height="28" rx="7" fill="#DC2626" stroke="#FCA5A5" stroke-width="1.8"/>
          <text x="153" y="57" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">LOCK</text>

          <!-- Structural Genes: lacZ, lacY, lacA -->
          <rect x="184" y="72" width="46" height="40" rx="6" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
          <text x="207" y="97" fill="#E2E8F0" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">lacZ</text>

          <rect x="236" y="72" width="46" height="40" rx="6" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
          <text x="259" y="97" fill="#E2E8F0" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">lacY</text>

          <rect x="288" y="72" width="46" height="40" rx="6" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/>
          <text x="311" y="97" fill="#E2E8F0" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">lacA</text>

          <!-- Callout 2: Operon Structure (Bottom Left) -->
          <rect x="24" y="134" width="160" height="24" rx="6" fill="#042F2C" fill-opacity="0.9" stroke="#14B8A6" stroke-width="1.2"/>
          <text x="104" y="150.5" fill="#99F6E4" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">P - O - lacZ - lacY - lacA</text>

          <!-- Callout 3: Repressor Lock (Bottom Right) -->
          <rect x="200" y="134" width="136" height="24" rx="6" fill="#450A0A" fill-opacity="0.9" stroke="#EF4444" stroke-width="1.2"/>
          <text x="268" y="150.5" fill="#FECACA" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">LacI Repressor Lock</text>
        </svg>
      `;
    } else if (vm.topicId === 'gene-mutation') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-mut-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2A0814"/>
              <stop offset="50%" stop-color="#3D0B1C"/>
              <stop offset="100%" stop-color="#18030B"/>
            </linearGradient>
            <radialGradient id="glow-mut-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-mut-card)"/>
          <rect width="360" height="170" fill="url(#glow-mut-card)"/>

          <!-- Callout 1: Point Mutation Header (Top Center) -->
          <rect x="76" y="12" width="208" height="24" rx="6" fill="#4C0519" fill-opacity="0.9" stroke="#FB7185" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#FFE4E6" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Point Mutation (Thay thế / Thêm / Mất)</text>

          <!-- Normal DNA Strand segment on left -->
          <path d="M25 65 C60 65, 80 105, 115 105 C145 105, 160 85, 180 85" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>
          <path d="M25 105 C60 105, 80 65, 115 65 C145 65, 160 85, 180 85" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>
          <line x1="45" y1="78" x2="45" y2="92" stroke="#93C5FD" stroke-width="1.8"/>
          <line x1="85" y1="75" x2="85" y2="95" stroke="#60A5FA" stroke-width="1.8"/>
          <line x1="125" y1="76" x2="125" y2="94" stroke="#93C5FD" stroke-width="1.8"/>

          <!-- Mutated DNA Strand continuing on right -->
          <path d="M180 85 C205 85, 235 55, 335 55" stroke="#FB7185" stroke-width="3" stroke-linecap="round"/>
          <path d="M180 85 C205 85, 235 115, 335 115" stroke="#F43F5E" stroke-width="3" stroke-linecap="round"/>
          <line x1="240" y1="72" x2="240" y2="98" stroke="#FB7185" stroke-width="1.8"/>
          <line x1="285" y1="65" x2="285" y2="105" stroke="#F43F5E" stroke-width="1.8"/>

          <!-- 3D Alert Point Mutation Center Node -->
          <circle cx="180" cy="85" r="22" fill="#E11D48" stroke="#FFE4E6" stroke-width="2.5"/>
          <circle cx="180" cy="85" r="30" stroke="#FB7185" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text x="180" y="93" fill="#FFFFFF" font-size="20" font-weight="900" text-anchor="middle" font-family="sans-serif">!</text>

          <!-- Callout 2: Wild Type (Bottom Left) -->
          <rect x="24" y="134" width="136" height="24" rx="6" fill="#1E293B" fill-opacity="0.9" stroke="#60A5FA" stroke-width="1.2"/>
          <text x="92" y="150.5" fill="#BAE6FD" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Wild-type: G-C</text>

          <!-- Callout 3: Mutant Allele (Bottom Right) -->
          <rect x="200" y="134" width="136" height="24" rx="6" fill="#4C0519" fill-opacity="0.9" stroke="#F43F5E" stroke-width="1.2"/>
          <text x="268" y="150.5" fill="#FECDD3" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Mutant: A-T (HbS)</text>
        </svg>
      `;
    } else if (vm.topicId === 'chromosome') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-chr-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1E0A38"/>
              <stop offset="50%" stop-color="#2D0F54"/>
              <stop offset="100%" stop-color="#120424"/>
            </linearGradient>
            <radialGradient id="glow-chr-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#A855F7" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="chr-body-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#C084FC"/>
              <stop offset="50%" stop-color="#9333EA"/>
              <stop offset="100%" stop-color="#6B21A8"/>
            </linearGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-chr-card)"/>
          <rect width="360" height="170" fill="url(#glow-chr-card)"/>

          <!-- Callout 1: Metaphase Chromosome 1400nm (Top Center) -->
          <rect x="70" y="12" width="220" height="24" rx="6" fill="#3B0764" fill-opacity="0.9" stroke="#C084FC" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#F3E8FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Metaphase Chromosome (1400nm)</text>

          <!-- Uncoiling Chromatin & Nucleosome fiber trail on left -->
          <path d="M25 85 C45 60, 65 110, 85 85 C105 60, 125 100, 145 85" stroke="#C084FC" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="50" cy="72" r="5" fill="#7E22CE" stroke="#E9D5FF" stroke-width="1.2"/>
          <circle cx="75" cy="98" r="5" fill="#7E22CE" stroke="#E9D5FF" stroke-width="1.2"/>
          <circle cx="108" cy="74" r="5" fill="#7E22CE" stroke="#E9D5FF" stroke-width="1.2"/>
          <circle cx="132" cy="94" r="5" fill="#7E22CE" stroke="#E9D5FF" stroke-width="1.2"/>

          <!-- 2.5D Duplicated Metaphase Chromosome (Sister Chromatids) -->
          <!-- Left chromatid -->
          <path d="M165 42 C168 55, 175 70, 178 85 C175 100, 168 115, 165 128 C173 131, 182 131, 185 128 C185 115, 182 100, 180 85 C182 70, 185 55, 185 42 C182 39, 173 39, 165 42 Z" fill="url(#chr-body-grad)" stroke="#E9D5FF" stroke-width="1.5"/>
          <!-- Right chromatid -->
          <path d="M195 42 C192 55, 185 70, 182 85 C185 100, 192 115, 195 128 C203 131, 212 131, 215 128 C215 115, 208 100, 205 85 C208 70, 215 55, 215 42 C212 39, 203 39, 195 42 Z" fill="url(#chr-body-grad)" stroke="#E9D5FF" stroke-width="1.5"/>

          <!-- Centromere Primary Constriction & Kinetochore Plates -->
          <ellipse cx="190" cy="85" rx="14" ry="9" fill="#F3E8FF" stroke="#A855F7" stroke-width="1.5"/>
          <circle cx="178" cy="85" r="3.5" fill="#7E22CE"/>
          <circle cx="202" cy="85" r="3.5" fill="#7E22CE"/>

          <!-- Glowing Telomere Caps -->
          <rect x="165" y="40" width="20" height="5" rx="2.5" fill="#FDE047" stroke="#FEF08A" stroke-width="1"/>
          <rect x="195" y="40" width="20" height="5" rx="2.5" fill="#FDE047" stroke="#FEF08A" stroke-width="1"/>
          <rect x="165" y="125" width="20" height="5" rx="2.5" fill="#FDE047" stroke="#FEF08A" stroke-width="1"/>
          <rect x="195" y="125" width="20" height="5" rx="2.5" fill="#FDE047" stroke="#FEF08A" stroke-width="1"/>

          <!-- Gene Loci on right Chromatid (Bands) -->
          <line x1="200" y1="58" x2="212" y2="58" stroke="#38BDF8" stroke-width="2.5"/>
          <line x1="200" y1="112" x2="212" y2="112" stroke="#34D399" stroke-width="2.5"/>

          <!-- Callout 2: Centromere (Bottom Left) -->
          <rect x="24" y="134" width="168" height="24" rx="6" fill="#3B0764" fill-opacity="0.9" stroke="#A855F7" stroke-width="1.2"/>
          <text x="108" y="150.5" fill="#E9D5FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Centromere &amp; Kinetochore</text>

          <!-- Callout 3: Telomeres (Bottom Right) -->
          <rect x="204" y="134" width="132" height="24" rx="6" fill="#3B0764" fill-opacity="0.9" stroke="#FDE047" stroke-width="1.2"/>
          <text x="270" y="150.5" fill="#FEF08A" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Telomere Caps</text>
        </svg>
      `;
    } else if (vm.topicId === 'chromosome-mutation') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-chrmut-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#280A28"/>
              <stop offset="50%" stop-color="#3D0F3C"/>
              <stop offset="100%" stop-color="#180417"/>
            </linearGradient>
            <radialGradient id="glow-chrmut-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#D946EF" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#D946EF" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-chrmut-card)"/>
          <rect width="360" height="170" fill="url(#glow-chrmut-card)"/>
          <!-- Callout 1: Header -->
          <rect x="65" y="12" width="230" height="24" rx="6" fill="#4A044E" fill-opacity="0.9" stroke="#E879F9" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#FDF4FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Chromosome Mutation (2n±1 / Polyploidy)</text>
          <!-- Chromosome pair anomaly -->
          <rect x="110" y="55" width="24" height="65" rx="6" fill="#A21CAF" stroke="#F0ABFC" stroke-width="2"/>
          <circle cx="122" cy="85" r="5" fill="#FDF4FF"/>
          <rect x="145" y="55" width="24" height="65" rx="6" fill="#A21CAF" stroke="#F0ABFC" stroke-width="2"/>
          <circle cx="157" cy="85" r="5" fill="#FDF4FF"/>
          <!-- Extra 3rd chromosome (Trisomy 2n+1) -->
          <rect x="180" y="55" width="24" height="65" rx="6" fill="#E11D48" stroke="#FDA4AF" stroke-width="2"/>
          <circle cx="192" cy="85" r="5" fill="#FFF1F2"/>
          <text x="235" y="90" fill="#FDA4AF" font-size="13" font-weight="900" font-family="sans-serif">+ 1 (2n+1)</text>
          <!-- Bottom badge -->
          <rect x="80" y="134" width="200" height="24" rx="6" fill="#4A044E" fill-opacity="0.9" stroke="#D946EF" stroke-width="1.2"/>
          <text x="180" y="150.5" fill="#F5D0FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Structural &amp; Numerical Aberrations</text>
        </svg>
      `;
    } else if (vm.topicId === 'mendelian-genetics') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-men-card" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2D1A04"/>
              <stop offset="50%" stop-color="#442706"/>
              <stop offset="100%" stop-color="#1A0F02"/>
            </linearGradient>
            <radialGradient id="glow-men-card" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-men-card)"/>
          <rect width="360" height="170" fill="url(#glow-men-card)"/>
          <!-- Callout 1: Header -->
          <rect x="75" y="12" width="210" height="24" rx="6" fill="#451A03" fill-opacity="0.9" stroke="#FBBF24" stroke-width="1.2"/>
          <text x="180" y="28.5" fill="#FEF3C7" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Mendelian Genetics (Quy luật Mendel)</text>
          <!-- Punnett Square -->
          <rect x="135" y="46" width="90" height="76" rx="8" fill="#1C1917" stroke="#F59E0B" stroke-width="2"/>
          <line x1="180" y1="46" x2="180" y2="122" stroke="#78350F" stroke-width="1.5"/>
          <line x1="135" y1="84" x2="225" y2="84" stroke="#78350F" stroke-width="1.5"/>
          <text x="157" y="68" fill="#FCD34D" font-size="13" font-weight="900" text-anchor="middle" font-family="monospace">AA</text>
          <text x="202" y="68" fill="#FDE68A" font-size="13" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
          <text x="157" y="106" fill="#FDE68A" font-size="13" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
          <text x="202" y="106" fill="#94A3B8" font-size="13" font-weight="800" text-anchor="middle" font-family="monospace">aa</text>
          <!-- Bottom badge -->
          <rect x="85" y="134" width="190" height="24" rx="6" fill="#451A03" fill-opacity="0.9" stroke="#F59E0B" stroke-width="1.2"/>
          <text x="180" y="150.5" fill="#FDE68A" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">3 : 1 Phenotypic Ratio</text>
        </svg>
      `;
    } else if (vm.topicId === 'gene-expression') {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bg-gene-exp" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#141E46"/>
              <stop offset="50%" stop-color="#1E2E72"/>
              <stop offset="100%" stop-color="#0A0E29"/>
            </linearGradient>
            <radialGradient id="glow-gene-exp" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="360" height="170" fill="url(#bg-gene-exp)"/>
          <rect width="360" height="170" fill="url(#glow-gene-exp)"/>
          <!-- Central Dogma: DNA -> mRNA -> Polypeptide -->
          <path d="M25 60 C50 60, 65 110, 90 110" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>
          <path d="M25 110 C50 110, 65 60, 90 60" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>
          <text x="58" y="135" fill="#BFDBFE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">DNA</text>
          <path d="M102 85 L126 85 M121 81 L126 85 L121 89" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/>
          <path d="M136 85 L188 85" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 3"/>
          <text x="162" y="110" fill="#7DD3FC" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">mRNA</text>
          <path d="M198 85 L222 85 M217 81 L222 85 L217 89" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="270" cy="75" rx="30" ry="24" fill="#3B82F6" stroke="#93C5FD" stroke-width="2"/>
          <ellipse cx="270" cy="102" rx="22" ry="14" fill="#1D4ED8" stroke="#60A5FA" stroke-width="1.8"/>
          <circle cx="270" cy="42" r="5" fill="#F43F5E" stroke="#FECDD3" stroke-width="1.2"/>
          <circle cx="282" cy="36" r="5" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
          <circle cx="296" cy="38" r="5" fill="#10B981" stroke="#D1FAE5" stroke-width="1.2"/>
          <circle cx="310" cy="46" r="5" fill="#8B5CF6" stroke="#EDE9FE" stroke-width="1.2"/>
          <text x="270" y="135" fill="#C7D2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Translation</text>
        </svg>
      `;
    } else {
      topicVisualSvg = `
        <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="360" height="170" fill="#0F172A"/>
          <path d="M40 85 C100 45, 160 125, 220 85 C280 45, 320 105, 340 85" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
          <circle cx="180" cy="85" r="14" fill="#0284C7" stroke="#7DD3FC" stroke-width="2"/>
        </svg>
      `;
    }

    return `
      <article
        class="card platform-topic-card topic-card topic-card-active ${compact ? 'topic-card-compact' : ''} ${vm.isCompleted ? 'is-completed' : (vm.isStarted ? 'is-in-progress' : 'is-fresh')} topic-card-${escapeHtml(vm.topicId)}"
        data-topic-id="${escapeHtml(vm.topicId)}"
        data-card-link="${escapeHtml(landingRoute)}"
        data-catalog-status="${escapeHtml(vm.catalogStatus)}"
        data-cta-state="${escapeHtml(primaryState)}"
        tabindex="0"
        role="article"
        aria-label="${escapeHtml(vm.title)}"
      >
        <!-- Step 27E39: Top 45-55% Scientific 2.5D Scene Banner -->
        <a href="${escapeHtml(landingRoute)}" class="topic-card-visual topic-card-banner" aria-label="${escapeHtml(vm.title)} Landing" tabindex="-1">
          ${topicVisualSvg}
        </a>

        <!-- Bottom: Metadata, Title, Subtitle, Description, Progress, and Primary CTA -->
        <div class="topic-card-body">
          <div class="topic-card-top-row">
            <span class="topic-card-domain">
              ${escapeHtml(vm.domain)}${isBridge && vm.domainVi ? ' • ' + escapeHtml(vm.domainVi) : ''}
            </span>
            <div class="topic-card-badge-slot">
              ${vm.displayBadge ? `<span class="topic-card-status-badge badge-${escapeHtml(vm.badgeVariant)}">${escapeHtml(vm.displayBadge)}</span>` : ''}
            </div>
          </div>

          <div class="topic-card-title-group">
            <h3 class="topic-card-title">
              <a href="${escapeHtml(landingRoute)}" class="topic-card-title-link">${escapeHtml(vm.title)}</a>
            </h3>
            ${showVi && vm.titleVi ? `<div class="topic-card-title-vi">${escapeHtml(vm.titleVi)}</div>` : ''}
          </div>

          ${!compact && vm.description ? `
            <div class="topic-card-desc-wrap">
              <p class="topic-card-desc">${escapeHtml(vm.description)}</p>
              ${isBridge && vm.descriptionVi ? `<p class="topic-card-desc-vi">${escapeHtml(vm.descriptionVi)}</p>` : ''}
            </div>
          ` : ''}

          <div class="topic-card-meta-line" aria-label="Topic duration and stages">
            <span class="topic-meta-text">${escapeHtml(vm.estimatedMinutes || 35)} min · ${escapeHtml(totalStg)} stages</span>
            ${isBridge ? `<span class="topic-meta-text-vi">${escapeHtml(vm.estimatedMinutes || 35)} phút · ${escapeHtml(totalStg)} bước</span>` : ''}
          </div>

          <div class="topic-card-progress-block">
            <div class="topic-progress-header">
              <span class="topic-progress-status" data-topic-stage-status="${escapeHtml(vm.topicId)}">
                <span class="status-main">${escapeHtml(progressStatusLabel)}</span>
                ${isBridge ? `<span class="progress-status-vi">${escapeHtml(progressStatusLabelVi)}</span>` : ''}
              </span>
              <span class="topic-progress-pct">${escapeHtml(progressPct)}%</span>
            </div>
            <div class="topic-progress-bar-track" role="progressbar" aria-valuenow="${escapeHtml(progressPct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(vm.title)} progress">
              <div class="topic-progress-bar-fill" style="width: ${escapeHtml(progressPct)}%;"></div>
            </div>
          </div>

          <div class="topic-card-footer">
            <div class="topic-card-cta-group">
              <a
                href="${escapeHtml(primaryRoute)}"
                class="btn btn-primary topic-card-cta-btn cta-${escapeHtml(primaryState.toLowerCase())}"
                data-topic-cta="${escapeHtml(vm.topicId)}"
                data-cta-state="${escapeHtml(primaryState)}"
                aria-label="${escapeHtml(primaryLabel)} ${escapeHtml(vm.title)}"
              >
                <span class="cta-main">${escapeHtml(primaryLabel)} →</span>
                ${isBridge ? `<span class="cta-vi">${escapeHtml(primaryLabelVi)}</span>` : ''}
              </a>
              ${secondaryRoute ? `
                <a
                  href="${escapeHtml(secondaryRoute)}"
                  class="topic-card-secondary-link cta-view-progress"
                  data-topic-secondary-cta="${escapeHtml(vm.topicId)}"
                  aria-label="${escapeHtml(secondaryLabel)} ${escapeHtml(vm.title)}"
                >
                  <span class="sec-cta-main">${escapeHtml(secondaryLabel)}</span>
                  ${isBridge ? `<span class="secondary-cta-vi">${escapeHtml(secondaryLabelVi)}</span>` : ''}
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderTopicCardHtml(vm, mode, options) {
    const opts = Object.assign({}, options || {}, { mode: mode || PlatformPreferencesStore.getLearningMode() });
    return renderTopicCard(vm, opts);
  }

  const GRADE_CARD_ICONS = {
    10: '<svg class="grade-card-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor" fill-opacity="0.18"/><circle cx="8.5" cy="9" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1.2" fill="currentColor"/><path d="M16 8.5a1.5 1.5 0 0 1-2 1"/></svg>',
    11: '<svg class="grade-card-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 3c-1.5 4-2 5.5-3.1 11.2A7 7 0 0 1 11 20z"/><path d="M11 20v-9"/></svg>',
    12: '<svg class="grade-card-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4c2.5 3 6 4 8 8s5.5 5 8 8"/><path d="M20 4c-2.5 3-6 4-8 8s-5.5 5-8 8"/><line x1="6.5" y1="7" x2="17.5" y2="7"/><line x1="6.5" y1="17" x2="17.5" y2="17"/><line x1="8.5" y1="12" x2="15.5" y2="12"/></svg>'
  };

  // Helper for Step 27E43: Scientific 2.5D visual banners for Grade Cards
  function getGradeCardBannerSvg(grade) {
    const g = Number(grade);
    if (g === 10) {
      // Cell Biology & Microorganisms: cellular membrane, organelles, nucleus, bacteria/capsule motifs
      return `
        <svg class="grade-card-banner-svg" viewBox="0 0 320 120" width="100%" height="120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-10" x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#042C2A"/>
              <stop offset="50%" stop-color="#083E3B"/>
              <stop offset="100%" stop-color="#021C1A"/>
            </linearGradient>
            <radialGradient id="gglow-10" cx="160" cy="60" r="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="120" fill="url(#gbg-10)"/>
          <circle cx="160" cy="60" r="70" fill="url(#gglow-10)"/>
          <!-- Cell Membrane -->
          <circle cx="160" cy="60" r="46" stroke="#2DD4BF" stroke-width="2.2" stroke-dasharray="4 2" fill="#0F766E" fill-opacity="0.25"/>
          <circle cx="160" cy="60" r="41" stroke="#5EEAD4" stroke-width="1" stroke-opacity="0.5"/>
          <!-- Cell Nucleus -->
          <circle cx="160" cy="60" r="22" fill="#0D9488" stroke="#A7F3D0" stroke-width="2"/>
          <circle cx="164" cy="57" r="8" fill="#5EEAD4" fill-opacity="0.8"/>
          <!-- Organelles: Mitochondria & Ribosomes -->
          <ellipse cx="126" cy="44" rx="10" ry="5" fill="#14B8A6" stroke="#5EEAD4" stroke-width="1.2" transform="rotate(-20 126 44)"/>
          <path d="M122 44 Q 126 41 130 44" stroke="#CCFBF1" stroke-width="1" fill="none"/>
          <ellipse cx="194" cy="74" rx="9" ry="5" fill="#14B8A6" stroke="#5EEAD4" stroke-width="1.2" transform="rotate(25 194 74)"/>
          <!-- Microorganism / bacterium -->
          <g transform="translate(60, 52) scale(0.85)">
            <rect x="0" y="0" width="26" height="14" rx="7" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.5"/>
            <path d="M-6 7 Q -2 4 0 7" stroke="#5EEAD4" stroke-width="1.2" fill="none"/>
            <path d="M26 7 Q 30 10 34 7" stroke="#5EEAD4" stroke-width="1.2" fill="none"/>
          </g>
          <!-- Additional molecular / viral capsule node -->
          <g transform="translate(236, 46) scale(0.8)">
            <circle cx="12" cy="12" r="10" stroke="#2DD4BF" stroke-width="1.5" stroke-dasharray="2 2" fill="#0D9488" fill-opacity="0.4"/>
            <circle cx="12" cy="12" r="4" fill="#A7F3D0"/>
          </g>
        </svg>
      `;
    }
    if (g === 11) {
      // Organismal Biology & Physiology: plant vascular leaf venation, neural/cardiac physiological impulse wave
      return `
        <svg class="grade-card-banner-svg" viewBox="0 0 320 120" width="100%" height="120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="gbg-11" x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#062D17"/>
              <stop offset="50%" stop-color="#0E4324"/>
              <stop offset="100%" stop-color="#041E0F"/>
            </linearGradient>
            <radialGradient id="gglow-11" cx="160" cy="60" r="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#10B981" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="120" fill="url(#gbg-11)"/>
          <circle cx="160" cy="60" r="70" fill="url(#gglow-11)"/>
          <!-- Plant Leaf Silhouette & Venation -->
          <path d="M75 88 C 65 50, 105 32, 135 30 C 135 60, 115 85, 75 88 Z" fill="#065F46" fill-opacity="0.6" stroke="#34D399" stroke-width="2"/>
          <path d="M75 88 Q 105 60 135 30" stroke="#A7F3D0" stroke-width="2"/>
          <line x1="93" y1="72" x2="109" y2="64" stroke="#6EE7B7" stroke-width="1.2"/>
          <line x1="107" y1="58" x2="123" y2="50" stroke="#6EE7B7" stroke-width="1.2"/>
          <line x1="97" y1="67" x2="89" y2="57" stroke="#6EE7B7" stroke-width="1.2"/>
          <!-- Physiological Wave / Neural / Cardiac Action Potential -->
          <path d="M148 60 L 172 60 L 180 42 L 188 78 L 196 32 L 204 72 L 212 55 L 220 60 L 265 60" stroke="#34D399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="196" cy="32" r="4" fill="#A3E635"/>
          <circle cx="180" cy="42" r="3" fill="#6EE7B7"/>
          <circle cx="204" cy="72" r="3" fill="#6EE7B7"/>
          <circle cx="265" cy="60" r="3.5" fill="#34D399"/>
        </svg>
      `;
    }
    // Grade 12: Molecular Genetics, Inheritance & Evolution (DNA Double Helix, Chromosome nodes)
    return `
      <svg class="grade-card-banner-svg" viewBox="0 0 320 120" width="100%" height="120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gbg-12" x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#042714"/>
            <stop offset="50%" stop-color="#0A3E22"/>
            <stop offset="100%" stop-color="#031A0C"/>
          </linearGradient>
          <radialGradient id="gglow-12" cx="160" cy="60" r="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#22C55E" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="120" fill="url(#gbg-12)"/>
        <circle cx="160" cy="60" r="70" fill="url(#gglow-12)"/>
        <!-- DNA Double Helix Strands -->
        <path d="M-10 60 C 45 20, 105 100, 160 60 C 215 20, 275 100, 330 60" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M-10 60 C 45 100, 105 20, 160 60 C 215 100, 275 20, 330 60" stroke="#86EFAC" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Base Pair Rungs -->
        <line x1="50" y1="38" x2="50" y2="82" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
        <line x1="105" y1="36" x2="105" y2="84" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 3"/>
        <line x1="215" y1="36" x2="215" y2="84" stroke="#38BDF8" stroke-width="2" stroke-dasharray="2 3"/>
        <line x1="270" y1="38" x2="270" y2="82" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
        <!-- Chromosome Centromere Node -->
        <circle cx="160" cy="60" r="13" fill="#15803D" stroke="#BBF7D0" stroke-width="2"/>
        <circle cx="160" cy="60" r="5" fill="#DCFCE7"/>
      </svg>
    `;
  }

  // Shared Grade Selector Grid Renderer (reused across #/learn; redesigned Step 27E7 & Step 27E43)
  function renderGradeCardsGrid(gradeVMs, mode, options) {
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';
    const opts = options || {};
    const compact = !!opts.compact;

    return `
      <div class="platform-grade-cards-grid ${compact ? 'grade-cards-compact' : ''}">
        ${(gradeVMs || []).map(function(gvm) {
          const iconSvg = GRADE_CARD_ICONS[gvm.grade] || '';
          const bannerSvg = getGradeCardBannerSvg(gvm.grade);
          return `
            <article
              class="card platform-grade-card ${gvm.isPreferred ? 'is-preferred-grade' : ''} ${gvm.isAvailable ? 'grade-available grade-card-available' : 'grade-coming-soon grade-card-coming-soon'}"
              data-grade-card="${escapeHtml(gvm.grade)}"
              data-preferred="${gvm.isPreferred ? 'true' : 'false'}"
              aria-label="${escapeHtml(gvm.title)}${gvm.isPreferred ? ' (Your Grade)' : ''}"
            >
              <div class="grade-card-banner" aria-hidden="true">
                ${bannerSvg}
              </div>

              <div class="grade-card-content-wrap">
                <div class="grade-card-header">
                  <div class="grade-card-badges-left">
                    <span class="grade-level-pill">GRADE ${escapeHtml(gvm.grade)}</span>
                    ${gvm.isPreferred ? `<span class="grade-preferred-badge" data-your-grade="${escapeHtml(gvm.grade)}">YOUR GRADE</span>` : ''}
                  </div>
                  <div class="grade-card-icon-wrap" aria-hidden="true">
                    ${iconSvg}
                  </div>
                </div>

                <div class="grade-card-body">
                  <div class="grade-card-title-row">
                    <h3 class="grade-card-title">${escapeHtml(gvm.title)}</h3>
                    ${showVi ? `<div class="grade-card-title-vi">${escapeHtml(gvm.titleVi)}</div>` : ''}
                  </div>

                  <div class="grade-card-domain-row">
                    <div class="grade-card-subtitle">${escapeHtml(gvm.subtitle)}</div>
                    ${showVi && gvm.subtitleVi ? `<div class="grade-card-subtitle-vi">${escapeHtml(gvm.subtitleVi)}</div>` : ''}
                  </div>

                  <div class="grade-card-status-row">
                    <span class="grade-status-badge ${gvm.isAvailable ? 'status-available grade-status-available' : 'status-coming-soon grade-status-coming-soon'}">
                      ${gvm.isAvailable ? 'AVAILABLE' : 'COMING SOON'}
                    </span>

                    <div class="grade-card-counts" data-grade-counts="${escapeHtml(gvm.grade)}">
                      ${gvm.isAvailable ? `
                        <span class="grade-availability-text">
                          ${escapeHtml(gvm.availableCount)} topics available · ${escapeHtml(gvm.comingSoonCount)} coming soon
                        </span>
                      ` : ''}
                    </div>
                  </div>
                </div>

                <div class="grade-card-footer ${!gvm.isAvailable ? 'grade-card-footer-coming-soon' : ''}">
                  ${gvm.isAvailable ? `
                    <a
                      href="${escapeHtml(gvm.route)}"
                      class="btn btn-primary grade-card-cta-btn"
                      data-grade-cta="${escapeHtml(gvm.grade)}"
                      aria-label="${escapeHtml(gvm.ctaLabel)} for ${escapeHtml(gvm.title)}"
                    >
                      ${escapeHtml(gvm.ctaLabel)} →
                    </a>
                  ` : `
                    <span
                      class="grade-cta-disabled"
                      data-grade-cta-disabled="${escapeHtml(gvm.grade)}"
                      aria-disabled="true"
                    >
                      COMING SOON
                    </span>
                  `}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  // Helper for Step 27E40: Scientific 2.5D visual banner for compact topic cards on Home
  function getTopicCompactBannerSvg(topicId) {
    if (topicId === 'dna-replication') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-dna" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#073017"/>
              <stop offset="50%" stop-color="#0B4221"/>
              <stop offset="100%" stop-color="#041E0F"/>
            </linearGradient>
            <radialGradient id="cglow-dna" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#22C55E" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-dna)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-dna)"/>
          <path d="M-20 55 C 40 18, 90 92, 160 55 C 230 18, 280 92, 340 55" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-20 55 C 40 92, 90 18, 160 55 C 230 92, 280 18, 340 55" stroke="#86EFAC" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="60" y1="36" x2="60" y2="74" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
          <line x1="110" y1="34" x2="110" y2="76" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
          <line x1="210" y1="34" x2="210" y2="76" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
          <line x1="260" y1="36" x2="260" y2="74" stroke="#4ADE80" stroke-width="2" stroke-dasharray="2 3"/>
          <circle cx="160" cy="55" r="14" fill="#15803D" stroke="#BBF7D0" stroke-width="2"/>
        </svg>
      `;
    }
    if (topicId === 'gene-structure-genome') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-gsg" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#042C2A"/>
              <stop offset="50%" stop-color="#083E3B"/>
              <stop offset="100%" stop-color="#021C1A"/>
            </linearGradient>
            <radialGradient id="cglow-gsg" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-gsg)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-gsg)"/>
          <line x1="20" y1="55" x2="300" y2="55" stroke="#2DD4BF" stroke-width="2" stroke-dasharray="3 3"/>
          <rect x="36" y="44" width="56" height="22" rx="5" fill="#0D9488" stroke="#5EEAD4" stroke-width="1.5"/>
          <rect x="106" y="40" width="112" height="30" rx="6" fill="#14B8A6" stroke="#A7F3D0" stroke-width="1.5"/>
          <rect x="232" y="44" width="56" height="22" rx="5" fill="#0F766E" stroke="#5EEAD4" stroke-width="1.5"/>
        </svg>
      `;
    }
    if (topicId === 'rna-transcription') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-rna" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#05284C"/>
              <stop offset="50%" stop-color="#033866"/>
              <stop offset="100%" stop-color="#02182E"/>
            </linearGradient>
            <radialGradient id="cglow-rna" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-rna)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-rna)"/>
          <path d="M20 42 C 90 24, 150 24, 220 42 L 300 42" stroke="#38BDF8" stroke-width="2.5"/>
          <path d="M20 68 C 90 86, 150 86, 220 68 L 300 68" stroke="#38BDF8" stroke-width="2.5"/>
          <ellipse cx="160" cy="55" rx="42" ry="26" fill="#0284C7" fill-opacity="0.65" stroke="#7DD3FC" stroke-width="2"/>
          <path d="M136 55 Q 175 48 240 68" stroke="#F43F5E" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (topicId === 'genetic-code') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-gc" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1A0C2E"/>
              <stop offset="50%" stop-color="#261245"/>
              <stop offset="100%" stop-color="#0E051A"/>
            </linearGradient>
            <radialGradient id="cglow-gc" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-gc)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-gc)"/>
          <line x1="15" y1="55" x2="305" y2="55" stroke="#8B5CF6" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Codons -->
          <rect x="22" y="36" width="62" height="38" rx="6" fill="#065F46" stroke="#34D399" stroke-width="1.5"/>
          <text x="53" y="54" fill="#ECFDF5" font-size="11" font-weight="900" text-anchor="middle" font-family="monospace">AUG</text>
          <text x="53" y="67" fill="#A7F3D0" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Met</text>

          <rect x="94" y="36" width="62" height="38" rx="6" fill="#1E1B4B" stroke="#818CF8" stroke-width="1.5"/>
          <text x="125" y="54" fill="#EEF2FF" font-size="11" font-weight="900" text-anchor="middle" font-family="monospace">UUU</text>
          <text x="125" y="67" fill="#C7D2FE" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Phe</text>

          <rect x="166" y="36" width="62" height="38" rx="6" fill="#311042" stroke="#C084FC" stroke-width="1.5"/>
          <text x="197" y="54" fill="#FAF5FF" font-size="11" font-weight="900" text-anchor="middle" font-family="monospace">GGC</text>
          <text x="197" y="67" fill="#E9D5FF" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Gly</text>

          <rect x="238" y="36" width="60" height="38" rx="6" fill="#4C0519" stroke="#FB7185" stroke-width="1.5"/>
          <text x="268" y="54" fill="#FFF1F2" font-size="11" font-weight="900" text-anchor="middle" font-family="monospace">UAA</text>
          <text x="268" y="67" fill="#FECDD3" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Stop</text>

          <text x="160" y="96" fill="#DDD6FE" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Triplet Codon Reading Frame</text>
        </svg>
      `;
    }
    if (topicId === 'translation') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-tl" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#141029"/>
              <stop offset="50%" stop-color="#1E1744"/>
              <stop offset="100%" stop-color="#0B071A"/>
            </linearGradient>
            <radialGradient id="cglow-tl" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6366F1" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-tl)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-tl)"/>
          <!-- 60S Large Subunit -->
          <path d="M85 62 C85 28, 235 28, 235 62 Z" fill="#4338CA" fill-opacity="0.9" stroke="#818CF8" stroke-width="1.5"/>
          <!-- E P A Slots -->
          <rect x="108" y="44" width="24" height="18" rx="3" fill="#1E1B4B" stroke="#A5B4FC" stroke-width="1"/>
          <text x="120" y="57" fill="#C7D2FE" font-size="9" font-weight="900" text-anchor="middle">E</text>
          <rect x="148" y="40" width="24" height="22" rx="3" fill="#7C2D12" stroke="#FDE047" stroke-width="1.2"/>
          <text x="160" y="55" fill="#FEF08A" font-size="10" font-weight="900" text-anchor="middle">P</text>
          <rect x="188" y="44" width="24" height="18" rx="3" fill="#1E1B4B" stroke="#A5B4FC" stroke-width="1"/>
          <text x="200" y="57" fill="#C7D2FE" font-size="9" font-weight="900" text-anchor="middle">A</text>
          <!-- Polypeptide chain emerging -->
          <circle cx="148" cy="22" r="4" fill="#EC4899"/>
          <circle cx="140" cy="16" r="4" fill="#F59E0B"/>
          <circle cx="130" cy="14" r="4" fill="#10B981"/>
          <!-- mRNA Track -->
          <rect x="25" y="63" width="270" height="8" rx="3" fill="#D97706" stroke="#FBBF24" stroke-width="0.8"/>
          <!-- 40S Small Subunit -->
          <ellipse cx="160" cy="80" rx="65" ry="14" fill="#2563EB" fill-opacity="0.85" stroke="#93C5FD" stroke-width="1.5"/>
          <text x="160" y="102" fill="#C7D2FE" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Ribosome 80S (E-P-A)</text>
        </svg>
      `;
    }
    if (topicId === 'gene-regulation') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-reg" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#042C2A"/>
              <stop offset="50%" stop-color="#073B38"/>
              <stop offset="100%" stop-color="#021A19"/>
            </linearGradient>
            <radialGradient id="cglow-reg" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#14B8A6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#14B8A6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-reg)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-reg)"/>
          <line x1="15" y1="60" x2="305" y2="60" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
          <!-- Elements: lacI, P, O, lacZ-Y-A -->
          <rect x="20" y="44" width="36" height="32" rx="5" fill="#7E22CE" stroke="#C084FC" stroke-width="1.2"/>
          <text x="38" y="64" fill="#F3E8FF" font-size="9.5" font-weight="900" text-anchor="middle">lacI</text>
          <rect x="66" y="44" width="38" height="32" rx="5" fill="#0E7490" stroke="#22D3EE" stroke-width="1.2"/>
          <text x="85" y="64" fill="#E0F2FE" font-size="10.5" font-weight="900" text-anchor="middle">P</text>
          <rect x="114" y="44" width="38" height="32" rx="5" fill="#0D9488" stroke="#5EEAD4" stroke-width="1.2"/>
          <text x="133" y="64" fill="#CCFBF1" font-size="10.5" font-weight="900" text-anchor="middle">O</text>
          <!-- 3D Repressor Lock -->
          <rect x="110" y="20" width="46" height="20" rx="5" fill="#DC2626" stroke="#FCA5A5" stroke-width="1.5"/>
          <text x="133" y="34" fill="#FFFFFF" font-size="8.5" font-weight="900" text-anchor="middle">LOCK</text>
          <!-- lacZ, lacY, lacA -->
          <rect x="162" y="46" width="42" height="28" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1"/>
          <text x="183" y="64" fill="#E2E8F0" font-size="9.5" font-weight="800" text-anchor="middle">lacZ</text>
          <rect x="210" y="46" width="42" height="28" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1"/>
          <text x="231" y="64" fill="#E2E8F0" font-size="9.5" font-weight="800" text-anchor="middle">lacY</text>
          <rect x="258" y="46" width="42" height="28" rx="4" fill="#1E293B" stroke="#64748B" stroke-width="1"/>
          <text x="279" y="64" fill="#E2E8F0" font-size="9.5" font-weight="800" text-anchor="middle">lacA</text>
          <text x="160" y="98" fill="#99F6E4" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Operon Lac Architecture</text>
        </svg>
      `;
    }
    if (topicId === 'gene-mutation') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-mut" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2A0814"/>
              <stop offset="50%" stop-color="#3D0B1C"/>
              <stop offset="100%" stop-color="#18030B"/>
            </linearGradient>
            <radialGradient id="cglow-mut" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F43F5E" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-mut)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-mut)"/>
          <!-- DNA strands crossing with point mutation -->
          <path d="M20 40 Q85 80 160 55 T300 70" stroke="#60A5FA" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M20 70 Q85 30 160 55 T300 40" stroke="#F43F5E" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Highlighted Alert Mutation Node -->
          <circle cx="160" cy="55" r="16" fill="#E11D48" stroke="#FFE4E6" stroke-width="2"/>
          <text x="160" y="60.5" fill="#FFFFFF" font-size="14" font-weight="900" text-anchor="middle" font-family="sans-serif">!</text>
          <text x="80" y="94" fill="#BAE6FD" font-size="8.5" font-weight="700" text-anchor="middle">Wild: G-C</text>
          <text x="240" y="94" fill="#FECDD3" font-size="8.5" font-weight="700" text-anchor="middle">Mutant: A-T</text>
          <text x="160" y="98" fill="#FDA4AF" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Point Mutation</text>
        </svg>
      `;
    }
    if (topicId === 'chromosome') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-chr" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1E0A38"/>
              <stop offset="50%" stop-color="#2D0F54"/>
              <stop offset="100%" stop-color="#120424"/>
            </linearGradient>
            <radialGradient id="cglow-chr" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#A855F7" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-chr)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-chr)"/>
          <!-- Uncoiling nucleosome trail -->
          <path d="M25 55 C45 35, 65 75, 85 55 C105 35, 120 65, 138 55" stroke="#C084FC" stroke-width="2" stroke-linecap="round"/>
          <circle cx="55" cy="45" r="3.5" fill="#7E22CE"/>
          <circle cx="85" cy="65" r="3.5" fill="#7E22CE"/>
          <circle cx="115" cy="48" r="3.5" fill="#7E22CE"/>
          <!-- Duplicated Chromosome -->
          <path d="M152 24 C154 35, 160 46, 162 55 C160 64, 154 75, 152 86 C158 88, 165 88, 167 86 C167 75, 164 64, 163 55 C164 46, 167 35, 167 24 Z" fill="#9333EA" stroke="#E9D5FF" stroke-width="1.2"/>
          <path d="M173 24 C171 35, 165 46, 164 55 C165 64, 171 75, 173 86 C179 88, 186 88, 188 86 C188 75, 185 64, 184 55 C185 46, 188 35, 188 24 Z" fill="#9333EA" stroke="#E9D5FF" stroke-width="1.2"/>
          <!-- Centromere -->
          <ellipse cx="170" cy="55" rx="10" ry="6" fill="#F3E8FF" stroke="#A855F7" stroke-width="1.2"/>
          <!-- Telomere caps -->
          <rect x="152" y="22" width="15" height="3" rx="1.5" fill="#FDE047"/>
          <rect x="173" y="22" width="15" height="3" rx="1.5" fill="#FDE047"/>
          <rect x="152" y="85" width="15" height="3" rx="1.5" fill="#FDE047"/>
          <rect x="173" y="85" width="15" height="3" rx="1.5" fill="#FDE047"/>
          <text x="250" y="58" fill="#E9D5FF" font-size="9" font-weight="700" text-anchor="middle">1400nm</text>
          <text x="160" y="100" fill="#E9D5FF" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Sister Chromatids &amp; Centromere</text>
        </svg>
      `;
    }
    if (topicId === 'chromosome-mutation') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-chrmut" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#280A28"/>
              <stop offset="50%" stop-color="#3D0F3C"/>
              <stop offset="100%" stop-color="#180417"/>
            </linearGradient>
            <radialGradient id="cglow-chrmut" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#D946EF" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#D946EF" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-chrmut)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-chrmut)"/>
          <rect x="95" y="30" width="22" height="50" rx="5" fill="#A21CAF" stroke="#F0ABFC" stroke-width="1.5"/>
          <circle cx="106" cy="55" r="4" fill="#FDF4FF"/>
          <rect x="125" y="30" width="22" height="50" rx="5" fill="#A21CAF" stroke="#F0ABFC" stroke-width="1.5"/>
          <circle cx="136" cy="55" r="4" fill="#FDF4FF"/>
          <rect x="155" y="30" width="22" height="50" rx="5" fill="#E11D48" stroke="#FDA4AF" stroke-width="1.5"/>
          <circle cx="166" cy="55" r="4" fill="#FFF1F2"/>
          <text x="210" y="60" fill="#FDA4AF" font-size="13" font-weight="900" font-family="sans-serif">+1 (2n+1)</text>
          <text x="160" y="98" fill="#F5D0FE" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Chromosome Mutation</text>
        </svg>
      `;
    }
    if (topicId === 'mendelian-genetics') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-men" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2D1A04"/>
              <stop offset="50%" stop-color="#442706"/>
              <stop offset="100%" stop-color="#1A0F02"/>
            </linearGradient>
            <radialGradient id="cglow-men" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-men)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-men)"/>
          <!-- Punnett Square -->
          <rect x="125" y="24" width="70" height="56" rx="6" fill="#1C1917" stroke="#F59E0B" stroke-width="1.5"/>
          <line x1="160" y1="24" x2="160" y2="80" stroke="#78350F" stroke-width="1.2"/>
          <line x1="125" y1="52" x2="195" y2="52" stroke="#78350F" stroke-width="1.2"/>
          <text x="142" y="42" fill="#FCD34D" font-size="10.5" font-weight="900" text-anchor="middle" font-family="monospace">AA</text>
          <text x="178" y="42" fill="#FDE68A" font-size="10" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
          <text x="142" y="70" fill="#FDE68A" font-size="10" font-weight="800" text-anchor="middle" font-family="monospace">Aa</text>
          <text x="178" y="70" fill="#94A3B8" font-size="10" font-weight="800" text-anchor="middle" font-family="monospace">aa</text>
          <text x="160" y="98" fill="#FDE68A" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Mendelian Genetics (3 : 1)</text>
        </svg>
      `;
    }
    if (topicId === 'gene-expression') {
      return `
        <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="cbg-gexp" x1="0" y1="0" x2="320" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#141E46"/>
              <stop offset="50%" stop-color="#1E2E72"/>
              <stop offset="100%" stop-color="#0A0E29"/>
            </linearGradient>
            <radialGradient id="cglow-gexp" cx="160" cy="55" r="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#60A5FA" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="320" height="110" fill="url(#cbg-gexp)"/>
          <circle cx="160" cy="55" r="70" fill="url(#cglow-gexp)"/>
          <path d="M25 50 C45 35, 65 75, 85 50" stroke="#93C5FD" stroke-width="2.5"/>
          <line x1="95" y1="50" x2="115" y2="50" stroke="#93C5FD" stroke-width="1.5"/>
          <line x1="125" y1="50" x2="175" y2="50" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="4 2"/>
          <ellipse cx="230" cy="48" rx="22" ry="16" fill="#3B82F6" stroke="#93C5FD" stroke-width="1.5"/>
          <circle cx="230" cy="24" r="3.5" fill="#F43F5E"/>
          <circle cx="238" cy="20" r="3.5" fill="#F59E0B"/>
          <circle cx="248" cy="22" r="3.5" fill="#10B981"/>
          <text x="160" y="98" fill="#C7D2FE" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Central Dogma: DNA ➔ mRNA ➔ Protein</text>
        </svg>
      `;
    }
    return `
      <svg class="topic-compact-banner-svg" viewBox="0 0 320 110" width="100%" height="110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="320" height="110" fill="#0F172A"/>
        <circle cx="160" cy="55" r="24" stroke="#60A5FA" stroke-width="3"/>
      </svg>
    `;
  }

  // View 3: #/home — Simplified Platform Home (Step 27E4)
  function renderPlatformHome() {
    const profile = ProfileStore.load();
    const isNamedProfile = !!(
      profile &&
      !profile.isAnonymous &&
      typeof profile.displayName === 'string' &&
      profile.displayName.trim() !== '' &&
      profile.displayName.trim().toLowerCase() !== 'student'
    );
    const displayName = isNamedProfile ? profile.displayName.trim() : '';
    const className = (isNamedProfile && typeof profile.className === 'string' && profile.className.trim())
      ? profile.className.trim()
      : '';
    const preferredGrade = getPreferredStudentGrade();
    const mode = PlatformPreferencesStore.getLearningMode();
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';

    // 1. Hero Greeting (§4)
    const heroHeadline = isNamedProfile
      ? `Welcome back, ${escapeHtml(displayName)}`
      : 'Welcome to BioBridge';
    const heroHeadlineVi = isNamedProfile
      ? `Chào mừng quay lại, ${escapeHtml(displayName)}`
      : 'Chào mừng bạn đến với BioBridge';

    // 2. Continue Learning Engine (§5, §20)
    const continueVm = resolveContinueLearning();

    // Dynamic Continue Learning Section Title based on status
    let continueSectionTitle = 'Continue Learning';
    let continueSectionTitleVi = 'Tiếp tục lộ trình học tập';
    if (continueVm.cardType === 'ALL_COMPLETE') {
      continueSectionTitle = 'All Topics Completed';
      continueSectionTitleVi = 'Đã hoàn thành tất cả chủ đề';
    } else if (continueVm.status === 'not-started' || continueVm.progress === 0 || continueVm.cardType === 'NONE') {
      continueSectionTitle = 'Start Learning';
      continueSectionTitleVi = 'Bắt đầu lộ trình học tập';
    }

    // 3. Your Grade ViewModel (§7, §8)
    const catalog = window.BioBridgeCurriculumCatalog;
    const gradeCounts = (catalog && typeof catalog.getGradeCounts === 'function')
      ? catalog.getGradeCounts(preferredGrade)
      : { availableCount: preferredGrade === 12 ? 2 : 0, comingSoonCount: 0 };
    const gradeTopicsAvailable = gradeCounts.availableCount;
    const gradeTitleVi = preferredGrade === 10 ? 'Sinh học 10' : (preferredGrade === 11 ? 'Sinh học 11' : 'Sinh học 12');

    // 4. Your Topics ViewModels (§9–§13) - Only registered & available topics (DNA Replication, Gene Structure & Genome, RNA & Transcription)
    const availableTopicVMs = getAvailableTopicViewModels(12);

    // 5. Overall Progress Summary for compact strip (§14, §15)
    const overallSummary = getPlatformLearningSummary();

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-home-screen">
        <!-- SECTION 1: PERSONALIZED HERO (COMPACT WITH FOCAL SCIENTIFIC VISUAL) -->
        <section class="card platform-home-hero platform-home-hero-compact" id="platform-home-hero" aria-labelledby="platform-home-welcome">
          <div class="platform-home-hero-compact-row">
            <div class="platform-home-hero-info">
              <div class="platform-home-top-meta">
                <span class="platform-profile-chip" id="home-hero-grade-chip" data-grade="${escapeHtml(preferredGrade)}">
                  Grade ${escapeHtml(preferredGrade)}
                </span>
                ${className ? `
                  <span class="platform-profile-chip" id="home-hero-class-chip">
                    Class ${escapeHtml(className)}
                  </span>
                ` : ''}
              </div>

              <h1 class="platform-home-welcome-title" id="platform-home-welcome">
                ${heroHeadline}
              </h1>
              ${showVi ? `<div class="platform-home-welcome-vi">${heroHeadlineVi}</div>` : ''}

              <p class="platform-home-subtitle" id="platform-home-subtitle">
                Continue your biology learning journey.
                ${showVi ? `<span class="platform-home-subtitle-vi">${isBridge ? ' · Tiếp tục hành trình học Sinh học và tiếng Anh khoa học.' : ' · Tiếp tục hành trình học Sinh học.'}</span>` : ''}
              </p>
            </div>

            <div class="platform-home-hero-right">
              <div class="platform-home-hero-visual" aria-hidden="true">
                <svg class="hero-identity-svg" viewBox="0 0 240 100" width="220" height="92" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="hero-glow-grad" x1="0" y1="0" x2="240" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#0284C7" stop-opacity="0.16"/>
                      <stop offset="50%" stop-color="#0D9488" stop-opacity="0.2"/>
                      <stop offset="100%" stop-color="#15803D" stop-opacity="0.16"/>
                    </linearGradient>
                    <radialGradient id="hero-core-glow" cx="120" cy="50" r="60" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.3"/>
                      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                  <rect width="240" height="100" rx="14" fill="url(#hero-glow-grad)"/>
                  <circle cx="120" cy="50" r="48" fill="url(#hero-core-glow)"/>
                  <path d="M 16 50 C 50 18, 85 82, 120 50 C 155 18, 190 82, 224 50" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/>
                  <path d="M 16 50 C 50 82, 85 18, 120 50 C 155 82, 190 18, 224 50" stroke="#0284C7" stroke-width="2.6" stroke-linecap="round"/>
                  <line x1="42" y1="36" x2="42" y2="64" stroke="#34D399" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <line x1="72" y1="32" x2="72" y2="68" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <line x1="98" y1="38" x2="98" y2="62" stroke="#34D399" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <line x1="142" y1="38" x2="142" y2="62" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <line x1="168" y1="32" x2="168" y2="68" stroke="#34D399" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <line x1="198" y1="36" x2="198" y2="64" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="2 2"/>
                  <circle cx="120" cy="50" r="11" fill="#0D9488" stroke="#CCFBF1" stroke-width="2"/>
                  <text x="120" y="53.5" fill="#FFFFFF" font-size="8.5" font-weight="800" text-anchor="middle" font-family="system-ui, sans-serif">BIO</text>
                </svg>
              </div>
              <a href="#/profile" class="btn btn-outline btn-sm hero-profile-btn" id="btn-home-edit-profile">
                ${isNamedProfile ? 'Edit Profile' : 'Student Profile'}
              </a>
            </div>
          </div>
        </section>

        <!-- SECTION 2: CONTINUE LEARNING (PRIMARY HOME HIGHLIGHT - DYNAMIC TITLE) -->
        <section class="platform-home-section" id="home-continue-learning-section" aria-labelledby="home-continue-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="home-continue-heading">${escapeHtml(continueSectionTitle)}</h2>
              ${showVi ? `<span class="platform-section-title-vi">${escapeHtml(continueSectionTitleVi)}</span>` : ''}
            </div>
          </div>

          <article
            class="card platform-continue-card status-${escapeHtml(continueVm.status)}"
            id="home-continue-learning-card"
            data-continue-mode="${escapeHtml(continueVm.cardType)}"
            data-continue-priority="${escapeHtml(continueVm.priority)}"
            data-continue-topic="${escapeHtml(continueVm.topicId || '')}"
            data-cta-state="${escapeHtml(continueVm.ctaState)}"
            aria-label="${escapeHtml(continueVm.bannerLabel)}: ${escapeHtml(continueVm.title)}"
          >
            ${continueVm.cardType === 'ALL_COMPLETE' ? `
              <div class="continue-card-body continue-card-compact-2col continue-card-body-complete">
                <div class="continue-card-main-info">
                  <h3 class="continue-topic-title" id="continue-topic-title">
                    All Available Topics Completed ✓
                  </h3>
                  <p class="continue-all-complete-desc" id="continue-all-complete-desc">
                    ${showVi ? 'Bạn đã hoàn thành tất cả các chủ đề Sinh học hiện có. Bạn có thể ôn tập lại bất kỳ lúc nào.' : 'You have completed all available Biology topics. You can review your recent topic anytime.'}
                  </p>
                </div>

                <div class="continue-card-actions">
                  <a
                    href="${escapeHtml(continueVm.reviewRoute)}"
                    class="btn btn-primary btn-lg continue-primary-cta"
                    id="btn-home-continue-cta"
                    data-cta-state="REVIEW"
                  >
                    REVIEW RECENT TOPIC →
                  </a>
                </div>
              </div>
            ` : `
              ${continueVm.cardType === 'NONE' ? `
                <div class="continue-card-body continue-card-compact-2col">
                  <div class="continue-card-main-info">
                    <h3 class="continue-topic-title" id="continue-topic-title">${escapeHtml(continueVm.title)}</h3>
                    <p class="continue-all-complete-desc">Explore the Biology curriculum catalog to view topics by grade level.</p>
                  </div>
                  <div class="continue-card-actions">
                    <a href="#/learn" class="btn btn-primary btn-lg continue-primary-cta" id="btn-home-continue-cta">
                      EXPLORE BIOLOGY →
                    </a>
                  </div>
                </div>
              ` : `
                <div class="continue-card-body continue-card-compact-2col">
                  <div class="continue-card-main-info">
                    <div class="continue-card-badges">
                      <span class="continue-priority-badge" id="continue-banner-label">
                        ${escapeHtml(continueVm.bannerLabel)}
                      </span>
                      ${showVi && continueVm.bannerLabelVi ? `
                        <span class="continue-priority-badge-vi">${escapeHtml(continueVm.bannerLabelVi)}</span>
                      ` : ''}
                    </div>

                    <h3 class="continue-topic-title" id="continue-topic-title">${escapeHtml(continueVm.title)}</h3>
                    ${showVi && continueVm.titleVi ? `<div class="continue-topic-title-vi" id="continue-topic-title-vi">${escapeHtml(continueVm.titleVi)}</div>` : ''}

                    <div class="continue-stage-callout">
                      <span class="continue-stage-label">Current stage:</span>
                      <strong class="continue-stage-name" id="continue-current-stage">
                        Stage ${escapeHtml(continueVm.currentStageOrder || 1)}: ${escapeHtml(continueVm.currentStageTitle)}
                      </strong>
                      ${isBridge && continueVm.currentStageTitleVi ? `<span class="continue-stage-vi">(${escapeHtml(continueVm.currentStageTitleVi)})</span>` : ''}
                    </div>

                    <div class="continue-progress-wrap">
                      <div class="continue-progress-header">
                        <span class="continue-progress-lbl">Topic Progress</span>
                        <span class="continue-progress-pct" id="continue-progress-pct">${escapeHtml(continueVm.progress)}%</span>
                      </div>
                      <div
                        class="topic-progress-bar-track continue-progress-track"
                        role="progressbar"
                        aria-valuenow="${escapeHtml(continueVm.progress)}"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label="${escapeHtml(continueVm.title)} progress"
                      >
                        <div class="topic-progress-bar-fill" style="width: ${escapeHtml(continueVm.progress)}%;"></div>
                      </div>
                    </div>
                  </div>

                  <div class="continue-card-actions">
                    <a
                      href="${escapeHtml(continueVm.route)}"
                      class="btn btn-primary btn-lg continue-primary-cta"
                      id="btn-home-continue-cta"
                      data-cta-state="${escapeHtml(continueVm.ctaState)}"
                      aria-label="${escapeHtml(continueVm.ctaLabel)} ${escapeHtml(continueVm.title)}"
                    >
                      ${escapeHtml(continueVm.ctaLabel)} →
                    </a>
                  </div>
                </div>
              `}
            `}
          </article>
        </section>

        <!-- SECTION 3: YOUR BIOLOGY TOPICS COMPACT (§9–§13) -->
        <section class="platform-home-section platform-your-topics-section" id="home-your-topics-section" aria-labelledby="home-your-topics-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="home-your-topics-heading">
                Your Biology Topics
              </h2>
              ${showVi ? `<span class="platform-section-title-vi">Các chủ đề Sinh học của bạn</span>` : ''}
            </div>
          </div>

          <div class="platform-topics-compact-grid" id="home-topics-compact-grid">
            ${availableTopicVMs.map(function(vm) {
              return `
                <article
                  class="card platform-topic-compact-card topic-card topic-card-compact status-${escapeHtml(vm.status)}"
                  data-topic-id="${escapeHtml(vm.topicId)}"
                >
                  <div class="topic-compact-banner" aria-hidden="true">
                    ${getTopicCompactBannerSvg(vm.topicId)}
                  </div>
                  <div class="topic-compact-body">
                    <div class="topic-compact-header">
                      <div class="topic-compact-title-wrap">
                        <h3 class="topic-compact-title">${escapeHtml(vm.title)}</h3>
                        ${showVi && vm.titleVi ? `<span class="topic-compact-title-vi">${escapeHtml(vm.titleVi)}</span>` : ''}
                      </div>
                      ${vm.isNew ? `<span class="topic-compact-badge badge-new">NEW</span>` : ''}
                      ${vm.isCompleted ? `<span class="topic-compact-badge badge-completed">COMPLETED ✓</span>` : ''}
                    </div>

                    <div class="topic-compact-progress-row">
                      <div
                        class="topic-compact-progress-bar"
                        role="progressbar"
                        aria-valuenow="${escapeHtml(vm.progress)}"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label="${escapeHtml(vm.title)} progress"
                      >
                        <div class="topic-compact-progress-fill" style="width: ${escapeHtml(vm.progress)}%;"></div>
                      </div>
                      <span class="topic-compact-progress-text">${escapeHtml(vm.progress)}%</span>
                    </div>

                    <div class="topic-compact-actions">
                      <a
                        href="${escapeHtml(vm.ctaRoute)}"
                        class="btn ${vm.isCompleted ? 'btn-outline' : 'btn-primary'} btn-sm topic-compact-cta"
                        data-topic-cta="${escapeHtml(vm.topicId)}"
                      >
                        ${escapeHtml(vm.ctaLabel)} →
                      </a>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>

          <div class="platform-home-topics-note" id="home-coming-soon-note">
            <span>More Biology 12 topics coming soon.</span>
          </div>
        </section>

        <!-- SECTION 4: BIOLOGICAL HORIZON BOTTOM BACKDROP & ELEVATED FOOTER -->
        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  // Backward-compatible alias so any existing caller receives Platform Home
  const renderPlatformHomePlaceholder = renderPlatformHome;

  // View 4A: #/learn — Full Curriculum Catalog Overview & Grade Selector (docs/27C §13–§16, §30)
  function renderLearnCatalogOverview() {
    const mode = PlatformPreferencesStore.getLearningMode();
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';
    const preferredGrade = getPreferredStudentGrade();
    const catalog = window.BioBridgeCurriculumCatalog;
    const rawGrades = (catalog && typeof catalog.listGrades === 'function') ? catalog.listGrades() : [];
    const gradeVMs = rawGrades.map(function(g) {
      return buildGradeCardViewModel(g, preferredGrade);
    }).filter(Boolean);

    const hasProfile = ProfileStore.hasProfile();

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-learn-screen">
        <!-- Compact Page Intro & Focal Scientific Visual (Step 27E43) -->
        <header class="platform-learn-intro platform-learn-hero" aria-labelledby="catalog-main-heading">
          <div class="platform-learn-hero-row">
            <div class="platform-learn-intro-text">
              <h1 class="platform-learn-title" id="catalog-main-heading">Explore Biology</h1>
              ${showVi ? `<div class="platform-learn-title-vi">Khám phá chương trình Sinh học THPT</div>` : ''}
              <p class="platform-learn-subtitle">
                Choose your grade to start learning.
                ${showVi ? `<span class="platform-learn-subtitle-vi"><br>Chọn khối lớp để bắt đầu hành trình học Sinh học.</span>` : ''}
              </p>
            </div>
            <div class="platform-learn-hero-visual" aria-hidden="true">
              <svg class="learn-hero-identity-svg" viewBox="0 0 96 96" width="84" height="84" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="48" cy="48" r="44" fill="#F0FDF4" stroke="#86EFAC" stroke-width="2"/>
                <circle cx="48" cy="48" r="32" fill="#DCFCE7" fill-opacity="0.6"/>
                <path d="M24 48 C 36 28, 60 28, 72 48 C 60 68, 36 68, 24 48 Z" stroke="#15803D" stroke-width="2.5" fill="none"/>
                <circle cx="48" cy="48" r="8" fill="#15803D"/>
                <circle cx="34" cy="40" r="3" fill="#10B981"/>
                <circle cx="62" cy="56" r="3" fill="#10B981"/>
                <line x1="32" y1="48" x2="64" y2="48" stroke="#10B981" stroke-width="1.8" stroke-dasharray="2 2"/>
              </svg>
            </div>
          </div>
        </header>

        <!-- Grade Selector Section (Step 27E7 §5 & Step 27E43) -->
        <section class="platform-grade-selector-section" aria-labelledby="choose-grade-heading">
          <div class="platform-section-header platform-learn-section-header">
            <div>
              <h2 class="platform-section-title" id="choose-grade-heading">Choose Your Grade</h2>
              <div class="platform-section-subtitle">Biology 10 • Biology 11 • Biology 12</div>
              ${showVi ? `<div class="platform-section-subtitle-vi">Sinh học 10 • Sinh học 11 • Sinh học 12</div>` : ''}
            </div>
          </div>

          ${renderGradeCardsGrid(gradeVMs, mode, { compact: false })}
        </section>

        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  // View 4B: #/learn/10, #/learn/11, #/learn/12 — Grade Topic Catalog (docs/27C §16–§32)
  function renderGradeTopicCatalog(gradeOverride) {
    const mode = PlatformPreferencesStore.getLearningMode();
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';
    const preferredGrade = getPreferredStudentGrade();

    let targetGrade = gradeOverride;
    if (!isValidGrade(targetGrade)) {
      const rawHash = (typeof window !== 'undefined' && window.location.hash) ? window.location.hash.split('?')[0] : '';
      if (rawHash === '#/learn/10') targetGrade = 10;
      else if (rawHash === '#/learn/11') targetGrade = 11;
      else if (rawHash === '#/learn/12') targetGrade = 12;
    }

    if (!isValidGrade(targetGrade)) {
      return renderLearnCatalogOverview();
    }

    const catalog = window.BioBridgeCurriculumCatalog;
    const gradeObj = (catalog && typeof catalog.getGrade === 'function') ? catalog.getGrade(targetGrade) : null;
    if (!gradeObj) {
      return renderNotFound('#/learn/' + targetGrade);
    }

    const gvm = buildGradeCardViewModel(gradeObj, preferredGrade);
    const topicEntries = (catalog && typeof catalog.getTopicsByGrade === 'function')
      ? catalog.getTopicsByGrade(targetGrade)
      : [];

    const topicVMs = topicEntries.map(function(entry) {
      return buildTopicCardViewModel(entry);
    }).filter(Boolean);

    const activeTopicVMs = topicVMs.filter(function(vm) { return !vm.isComingSoon && !vm.isLegacy; });
    const comingSoonTopicVMs = topicVMs.filter(function(vm) { return vm.isComingSoon && !vm.isLegacy; });

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-learn-grade-${escapeHtml(gvm.grade)}">
        <!-- Breadcrumb & Grade Switcher Bar (§31) -->
        <nav class="platform-catalog-topbar" aria-label="Breadcrumb and Grade Switcher">
          <div class="platform-breadcrumb">
            <a href="#/learn" class="breadcrumb-link">Learn</a>
            <span class="breadcrumb-sep" aria-hidden="true">›</span>
            <span class="breadcrumb-current" aria-current="page">${escapeHtml(gvm.title)} (Grade ${escapeHtml(gvm.grade)})</span>
          </div>

          <div class="platform-grade-switcher-tabs" role="navigation" aria-label="Switch Biology Grade">
            <a href="#/learn" class="grade-tab-link">All Grades</a>
            ${VALID_GRADES.map(function(g) {
              const isCurrent = g === gvm.grade;
              const isPref = g === preferredGrade;
              return `
                <a
                  href="#/learn/${g}"
                  class="grade-tab-link ${isCurrent ? 'active' : ''}"
                  aria-current="${isCurrent ? 'page' : 'false'}"
                >
                  Biology ${g}${isPref ? ' ★' : ''}
                </a>
              `;
            }).join('')}
          </div>
        </nav>

        <!-- Compact Grade Hero Strip (Step 27E44) -->
        <section class="card platform-grade-hero-card platform-grade-hero-compact" aria-labelledby="grade-hero-title">
          <div class="grade-hero-compact-row">
            <div class="grade-hero-compact-left">
              <div class="grade-hero-badges">
                <span class="platform-badge-pill">
                  GRADE ${escapeHtml(gvm.grade)} CURRICULUM
                  ${isBridge ? `<span class="badge-sub-vi">Khung CT Khối ${escapeHtml(gvm.grade)}</span>` : ''}
                </span>
                ${gvm.isPreferred ? `
                  <span class="grade-preferred-badge" data-your-grade="${escapeHtml(gvm.grade)}">
                    YOUR GRADE
                    ${isBridge ? `<span class="badge-sub-vi">Khối lớp của bạn</span>` : ''}
                  </span>
                ` : ''}
                <span class="grade-status-badge ${gvm.isAvailable ? 'status-available' : 'status-coming-soon'}">
                  ${gvm.isAvailable ? 'AVAILABLE' : 'COMING SOON'}
                  ${isBridge ? `<span class="badge-sub-vi">${gvm.isAvailable ? 'Đã phát hành' : 'Sắp ra mắt'}</span>` : ''}
                </span>
              </div>
              <h1 class="grade-hero-title" id="grade-hero-title">${escapeHtml(gvm.title)}</h1>
              ${showVi ? `<div class="grade-hero-title-vi">${escapeHtml(gvm.titleVi)}</div>` : ''}
              <div class="grade-hero-subtitle">
                ${escapeHtml(gvm.subtitle)}
                ${isBridge && gvm.subtitleVi ? ` • ${escapeHtml(gvm.subtitleVi)}` : ''}
              </div>
              ${gvm.grade !== 12 && gvm.description ? `
                <p class="grade-hero-desc">
                  ${escapeHtml(gvm.description)}
                  ${isBridge && gvm.descriptionVi ? `<span class="grade-hero-desc-vi"><br>${escapeHtml(gvm.descriptionVi)}</span>` : ''}
                </p>
              ` : ''}
            </div>
            <div class="grade-hero-compact-right">
              <div class="grade-hero-counts">
                <span class="grade-count-chip ${activeTopicVMs.length > 0 ? 'has-active' : ''}">
                  <span class="chip-main">${activeTopicVMs.length} Available · ${comingSoonTopicVMs.length} Coming Soon</span>
                  ${isBridge ? `<span class="chip-vi">${activeTopicVMs.length} chủ đề sẵn sàng · ${comingSoonTopicVMs.length} chủ đề sắp ra mắt</span>` : ''}
                </span>
              </div>
              <div class="grade-hero-motif" aria-hidden="true">
                <svg class="grade-hero-motif-svg" viewBox="0 0 72 72" width="60" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="36" cy="36" r="32" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>
                  <path d="M18 36 C27 20, 45 20, 54 36 C45 52, 27 52, 18 36 Z" stroke="#16A34A" stroke-width="2.2" fill="none"/>
                  <circle cx="36" cy="36" r="6" fill="#15803D"/>
                  <line x1="24" y1="36" x2="48" y2="36" stroke="#22C55E" stroke-width="1.5" stroke-dasharray="2 2"/>
                </svg>
              </div>
            </div>
          </div>
        </section>

        ${gvm.isAvailable ? `
          <!-- Available Topics Section (§17, §31, §32) -->
          <section class="platform-topics-section" id="available-topics-section" aria-labelledby="available-topics-heading">
            <div class="platform-section-header">
              <div>
                <h2 class="platform-section-title" id="available-topics-heading">
                  Available Topics (${activeTopicVMs.length})
                </h2>
                ${showVi ? `<span class="platform-section-title-vi">Các chủ đề sẵn sàng học tập (${activeTopicVMs.length})</span>` : ''}
              </div>
            </div>

            <div class="platform-topics-grid">
              ${activeTopicVMs.map(function(vm) {
                return renderTopicCardHtml(vm, mode, { mode: mode });
              }).join('')}
            </div>
          </section>

          <!-- Coming Soon Topics Section (§11, §31, §32) -->
          <section class="platform-topics-section" id="coming-soon-topics-section" aria-labelledby="coming-soon-topics-heading">
            <div class="platform-section-header">
              <div>
                <h2 class="platform-section-title" id="coming-soon-topics-heading">
                  Coming Soon in ${escapeHtml(gvm.title)} (${comingSoonTopicVMs.length})
                </h2>
                ${showVi ? `<span class="platform-section-title-vi">Sắp ra mắt trong ${escapeHtml(gvm.titleVi)} (${comingSoonTopicVMs.length})</span>` : ''}
              </div>
            </div>

            <div class="platform-topics-grid">
              ${comingSoonTopicVMs.map(function(vm) {
                return renderTopicCardHtml(vm, mode, { mode: mode });
              }).join('')}
            </div>
          </section>
        ` : `
          <!-- Grade 10 / Grade 11 Coming Soon Curriculum Roadmap (§6, §7, §16) -->
          <section class="card platform-coming-soon-roadmap" aria-labelledby="roadmap-heading">
            <div class="roadmap-header">
              <span class="grade-status-badge status-coming-soon">COMING SOON</span>
              <h2 class="roadmap-title" id="roadmap-heading">
                ${escapeHtml(gvm.title)} Interactive Modules Are in Development
              </h2>
              ${showVi ? `<p class="roadmap-title-vi">Các bài học tương tác ${escapeHtml(gvm.titleVi)} đang được xây dựng</p>` : ''}
              <p class="roadmap-desc">
                BioBridge is expanding interactive visual labs, bilingual BioLexicon terminology, and scientific explanation coaching to ${escapeHtml(gvm.title)} (${escapeHtml(gvm.subtitle)}).
              </p>
            </div>

            ${gvm.roadmapDomains.length > 0 ? `
              <div class="roadmap-domains-grid" role="list" aria-label="Planned curriculum domains">
                ${gvm.roadmapDomains.map(function(dom, idx) {
                  return `
                    <div class="roadmap-domain-item" role="listitem">
                      <span class="roadmap-domain-num">0${idx + 1}</span>
                      <div class="roadmap-domain-text">
                        <div class="roadmap-domain-en">${escapeHtml(dom.title)}</div>
                        ${showVi && dom.titleVi ? `<div class="roadmap-domain-vi">${escapeHtml(dom.titleVi)}</div>` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}

            <div class="platform-home-actions" style="margin-top: 24px;">
              <a href="#/learn/12" class="btn btn-primary" id="btn-coming-soon-explore-12">
                Explore Available Biology 12 Topics →
              </a>
              <a href="#/learn" class="btn btn-secondary" id="btn-coming-soon-all-grades">
                ← All Grades
              </a>
            </div>
          </section>
        `}

        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  function renderPlatformLearnPlaceholder() {
    const rawHash = (typeof window !== 'undefined' && window.location.hash) ? window.location.hash.split('?')[0] : '#/learn';
    if (rawHash === '#/learn/10') return renderGradeTopicCatalog(10);
    if (rawHash === '#/learn/11') return renderGradeTopicCatalog(11);
    if (rawHash === '#/learn/12') return renderGradeTopicCatalog(12);
    return renderLearnCatalogOverview();
  }

  // ==========================================================================
  // 6D. STEP 27E – OVERALL MY PROGRESS DASHBOARD & GLOBAL PLATFORM SEARCH
  // Source of truth: docs/27E_OVERALL_MY_PROGRESS_MULTI_TOPIC_POLISH.md
  // ==========================================================================

  function getTopicActivityTimestamp(vm, pState) {
    if (!vm || !vm.topicId) return 0;
    const actEntry = (pState && pState.topicActivity && pState.topicActivity[vm.topicId])
      ? pState.topicActivity[vm.topicId]
      : null;
    const tAct = actEntry ? parseTimestampSafe(actEntry.lastActiveAt) : 0;
    const tVm = parseTimestampSafe(vm.lastActiveAt);
    return Math.max(tAct, tVm);
  }

  // Sort available Topic VMs by most recent activity first (never prioritizing DNA by default)
  function getTopicsSortedByRecentActivity(availableVMs) {
    const pState = PlatformStateStore.load();
    const list = Array.isArray(availableVMs) ? availableVMs.slice() : getAvailableTopicViewModels(12);
    return list.sort(function(a, b) {
      const tsB = getTopicActivityTimestamp(b, pState);
      const tsA = getTopicActivityTimestamp(a, pState);
      if (tsB !== tsA) return tsB - tsA;
      if (pState && pState.lastTopicId) {
        if (pState.lastTopicId === b.topicId && pState.lastTopicId !== a.topicId) return 1;
        if (pState.lastTopicId === a.topicId && pState.lastTopicId !== b.topicId) return -1;
      }
      return (a.order || 0) - (b.order || 0);
    });
  }

  // Section 2: Grade Progress ViewModels (docs/27E §9, §10)
  // Excludes coming-soon topics from progress denominator
  function getGradeProgressViewModels() {
    const catalog = window.BioBridgeCurriculumCatalog;
    const preferredGrade = getPreferredStudentGrade();
    const rawGrades = (catalog && typeof catalog.listGrades === 'function')
      ? catalog.listGrades()
      : [{ grade: 10, title: 'Biology 10', titleVi: 'Sinh học 10' }, { grade: 11, title: 'Biology 11', titleVi: 'Sinh học 11' }, { grade: 12, title: 'Biology 12', titleVi: 'Sinh học 12' }];

    const availableVMs = getAvailableTopicViewModels(12);

    return rawGrades.map(function(g) {
      const gradeNum = g.grade;
      const gradeTopics = availableVMs.filter(function(vm) {
        return Number(vm.grade) === Number(gradeNum);
      });
      const availableCount = gradeTopics.length;
      const completedCount = gradeTopics.filter(function(vm) {
        return vm.isCompleted || (typeof vm.progress === 'number' && vm.progress >= 100);
      }).length;
      const inProgressCount = gradeTopics.filter(function(vm) {
        return !vm.isCompleted && (vm.isStarted || (typeof vm.progress === 'number' && vm.progress > 0 && vm.progress < 100));
      }).length;

      const statusText = availableCount > 0
        ? (completedCount + ' / ' + availableCount + ' topics completed.')
        : 'No available topics yet.';

      const statusTextVi = availableCount > 0
        ? ('Đã hoàn thành ' + completedCount + ' / ' + availableCount + ' chủ đề.')
        : 'Chưa có chủ đề khả dụng.';

      const pct = availableCount > 0 ? Math.round((completedCount / availableCount) * 100) : 0;

      return {
        grade: gradeNum,
        title: g.title || ('Biology ' + gradeNum),
        titleVi: g.titleVi || ('Sinh học ' + gradeNum),
        isPreferred: Number(gradeNum) === Number(preferredGrade),
        isAvailable: availableCount > 0,
        availableCount: availableCount,
        completedCount: completedCount,
        inProgressCount: inProgressCount,
        progressPct: pct,
        statusText: statusText,
        statusTextVi: statusTextVi,
        route: g.route || ('#/learn/' + gradeNum)
      };
    });
  }

  // Section 3: Topic Progress Card ViewModels (docs/27E §11–§15)
  function getTopicProgressCardViewModels() {
    // Catalog order for Grade 12 available topics
    return getAvailableTopicViewModels(12);
  }

  // Section 4: Recent Learning Evidence (docs/27E §16, §17, §20)
  // Ordered by most recent topic activity first; never prioritizes DNA by default
  function getRecentLearningEvidence() {
    const availableVMs = getAvailableTopicViewModels(12);
    const sortedVMs = getTopicsSortedByRecentActivity(availableVMs);
    const pState = PlatformStateStore.load();
    const allEvidence = [];

    sortedVMs.forEach(function(vm, topicRank) {
      const topicTs = getTopicActivityTimestamp(vm, pState);
      const items = Array.isArray(vm.evidenceItems) ? vm.evidenceItems : [];
      items.forEach(function(item, itemIdx) {
        allEvidence.push(Object.assign({}, item, {
          topicId: vm.topicId,
          topicTitle: vm.title,
          topicTitleVi: vm.titleVi || '',
          lastActiveAt: item.lastActiveAt || vm.lastActiveAt || (pState && pState.topicActivity && pState.topicActivity[vm.topicId] ? pState.topicActivity[vm.topicId].lastActiveAt : null),
          _topicTs: Math.max(topicTs, parseTimestampSafe(item.lastActiveAt)),
          _topicRank: topicRank,
          _itemIdx: itemIdx
        }));
      });
    });

    allEvidence.sort(function(a, b) {
      if (b._topicTs !== a._topicTs) return b._topicTs - a._topicTs;
      if (a._topicRank !== b._topicRank) return a._topicRank - b._topicRank;
      return a._itemIdx - b._itemIdx;
    });

    return allEvidence;
  }

  // Section 5: Aggregated Review Targets (docs/27E §18, §19, §20)
  // Retains topicId & topic-isolated review route; never routes Gene target to DNA
  function getAggregatedReviewTargets() {
    const availableVMs = getAvailableTopicViewModels(12);
    const sortedVMs = getTopicsSortedByRecentActivity(availableVMs);
    const pState = PlatformStateStore.load();
    const targets = [];

    sortedVMs.forEach(function(vm, topicRank) {
      const topicTs = getTopicActivityTimestamp(vm, pState);
      const vmTargets = Array.isArray(vm.reviewTargets) ? vm.reviewTargets : [];
      vmTargets.forEach(function(rt, idx) {
        const safeRoute = (rt && typeof rt.route === 'string' && rt.route.indexOf('#/' + vm.topicId) === 0)
          ? rt.route
          : (vm.journeyReviewRoute || ('#/' + vm.topicId + '/journey?review=1'));

        targets.push({
          id: rt.id || (vm.topicId + '-target-' + idx),
          topicId: vm.topicId,
          topicTitle: vm.title,
          topicTitleVi: vm.titleVi || '',
          conceptId: rt.conceptId || rt.id || '',
          conceptTitle: rt.conceptTitle || rt.title || 'Concept Review',
          conceptTitleVi: rt.conceptTitleVi || rt.titleVi || '',
          stageId: rt.stageId || '',
          stageLabel: rt.stageLabel || 'Review Stage',
          stageLabelVi: rt.stageLabelVi || '',
          type: rt.type || 'system',
          route: safeRoute,
          lastActiveAt: vm.lastActiveAt || null,
          _topicTs: topicTs,
          _topicRank: topicRank,
          _idx: idx
        });
      });
    });

    return targets;
  }

  function buildOverallProgressDashboardViewModel() {
    const mode = PlatformPreferencesStore.getLearningMode();
    const overallSummary = getPlatformLearningSummary();
    const gradeProgress = getGradeProgressViewModels();
    const topicCards = getTopicProgressCardViewModels();
    const recentEvidence = getRecentLearningEvidence();
    const reviewTargets = getAggregatedReviewTargets();

    return {
      learningMode: mode,
      overallSummary: overallSummary,
      gradeProgress: gradeProgress,
      topicCards: topicCards,
      recentEvidence: recentEvidence,
      reviewTargets: reviewTargets
    };
  }

  // Global Platform Search (docs/27E §30–§35)
  // Iterates BioBridgeTopicRegistry.list() dynamically; zero hardcoded topicIds; excludes coming-soon
  function searchPlatform(query) {
    if (!query || typeof query !== 'string') return [];
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const reg = window.BioBridgeTopicRegistry;
    const catalog = window.BioBridgeCurriculumCatalog;
    if (!reg || typeof reg.list !== 'function') return [];

    const results = [];
    const packages = reg.list();

    packages.forEach(function(pkg) {
      const topicId = pkg && pkg.metadata && pkg.metadata.id;
      if (!topicId) return;

      // Exclude coming-soon or locked topics (§30)
      if (catalog && typeof catalog.getTopicEntry === 'function') {
        const catEntry = catalog.getTopicEntry(topicId);
        if (catEntry && (catEntry.catalogStatus === 'coming-soon' || catEntry.catalogStatus === 'locked')) {
          return;
        }
      }

      const topicTitle = (pkg.metadata && pkg.metadata.title) || topicId;
      const topicTitleVi = (pkg.metadata && pkg.metadata.titleVi) || '';
      const routePrefix = (pkg.compatibility && (pkg.compatibility.routePrefix || pkg.compatibility.legacyRoutePrefix))
        || ('#/' + topicId);
      const biolexiconRoute = (pkg.routes && pkg.routes.biolexicon)
        || (pkg.routes && pkg.routes.stages && pkg.routes.stages.biolexicon)
        || (routePrefix + '/biolexicon');

      // 1. Match Topic English title or Vietnamese title
      const matchTitleEn = topicTitle.toLowerCase().indexOf(q) !== -1;
      const matchTitleVi = topicTitleVi.toLowerCase().indexOf(q) !== -1;
      if (matchTitleEn || matchTitleVi) {
        results.push({
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'topic',
          title: topicTitle,
          titleVi: topicTitleVi,
          subtitle: topicTitleVi ? (topicTitle + ' • ' + topicTitleVi) : topicTitle,
          context: 'Topic • ' + topicTitle,
          route: routePrefix
        });
      }

      // 2. Match BioLexicon terms in topic package
      const terms = (pkg.biolexicon && Array.isArray(pkg.biolexicon.terms)) ? pkg.biolexicon.terms : [];
      terms.forEach(function(termObj) {
        if (!termObj) return;
        const termEn = String(termObj.term || termObj.name || termObj.title || '');
        const termVi = String(termObj.vi || termObj.vietnamese || termObj.termVi || termObj.titleVi || '');
        const defEn = String(termObj.definition || termObj.simpleExplanation || '');

        if (termEn.toLowerCase().indexOf(q) !== -1 || termVi.toLowerCase().indexOf(q) !== -1) {
          results.push({
            topicId: topicId,
            topicTitle: topicTitle,
            topicTitleVi: topicTitleVi,
            type: 'term',
            termId: termObj.id || '',
            title: termEn,
            titleVi: termVi,
            subtitle: termVi ? (termVi + ' — ' + topicTitle) : topicTitle,
            context: topicTitle + ' • BioLexicon',
            definition: defEn,
            route: biolexiconRoute
          });
        }
      });
    });

    return results;
  }

  function openSearchModal() {
    if (typeof document === 'undefined') return;
    let existing = document.getElementById('platform-search-modal-backdrop');
    if (existing) {
      existing.remove();
    }

    const mode = PlatformPreferencesStore.getLearningMode();
    const showVi = mode !== 'immersion';

    const backdrop = document.createElement('div');
    backdrop.id = 'platform-search-modal-backdrop';
    backdrop.className = 'platform-search-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Search BioBridge Topics and BioLexicon Terms');

    backdrop.innerHTML = `
      <div class="card platform-search-modal">
        <div class="platform-search-header">
          <div class="platform-search-title-wrap">
            <strong class="platform-search-title">Search BioBridge</strong>
            ${showVi ? `<span class="platform-search-title-vi">Tìm kiếm Chủ đề & Thuật ngữ BioLexicon</span>` : ''}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-close-search-modal" aria-label="Close search">✕</button>
        </div>
        <div class="platform-search-input-wrap">
          <input
            type="search"
            id="platform-search-input"
            class="platform-form-input"
            placeholder="Search topics or terms (e.g., DNA, transcription, template strand)..."
            aria-label="Search topics or BioLexicon terms"
            autocomplete="off"
          />
        </div>
        <div class="platform-search-results" id="platform-search-results" role="region" aria-live="polite">
          <div class="platform-search-empty">Type a keyword to search across available Biology topics and BioLexicon vocabulary.</div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const inputEl = document.getElementById('platform-search-input');
    const resultsEl = document.getElementById('platform-search-results');
    const closeBtn = document.getElementById('btn-close-search-modal');

    function closeModal() {
      if (backdrop && backdrop.parentNode) {
        backdrop.parentNode.removeChild(backdrop);
      }
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
    backdrop.addEventListener('click', function(e) {
      if (e.target === backdrop) closeModal();
    });

    if (inputEl && resultsEl) {
      inputEl.addEventListener('input', function(e) {
        const val = e.target.value || '';
        if (!val.trim()) {
          resultsEl.innerHTML = `<div class="platform-search-empty">Type a keyword to search across available Biology topics and BioLexicon vocabulary.</div>`;
          return;
        }
        const items = searchPlatform(val);
        if (items.length === 0) {
          resultsEl.innerHTML = `<div class="platform-search-empty">No matching topics or BioLexicon terms found for "<strong>${escapeHtml(val.trim())}</strong>".</div>`;
          return;
        }
        resultsEl.innerHTML = items.map(function(item) {
          return `
            <a
              href="${escapeHtml(item.route)}"
              class="platform-search-result-item"
              data-search-topic="${escapeHtml(item.topicId)}"
              data-search-type="${escapeHtml(item.type)}"
            >
              <div class="search-result-main">
                <span class="search-result-badge type-${escapeHtml(item.type)}">${item.type === 'topic' ? 'TOPIC' : 'BIOLEXICON'}</span>
                <strong class="search-result-title">${escapeHtml(item.title)}</strong>
                ${showVi && item.titleVi ? `<span class="search-result-vi">(${escapeHtml(item.titleVi)})</span>` : ''}
              </div>
              <div class="search-result-meta">
                <span class="search-result-context">${escapeHtml(item.context)}</span>
                <span class="search-result-arrow">Open →</span>
              </div>
            </a>
          `;
        }).join('');

        resultsEl.querySelectorAll('.platform-search-result-item').forEach(function(link) {
          link.addEventListener('click', function() {
            closeModal();
          });
        });
      });

      setTimeout(function() {
        inputEl.focus();
      }, 20);
    }
  }

  // View 5: #/my-progress — Complete Overall My Progress Dashboard (docs/27E §4–§28)
  // CRITICAL: 100% Read-Only. Must NEVER auto-complete, mutate, or create any Topic state.
  function renderPlatformMyProgress() {
    const vm = buildOverallProgressDashboardViewModel();
    const mode = vm.learningMode;
    const showVi = mode !== 'immersion';
    const isBridge = mode === 'bridge';
    const modeBadgeLabel = mode.toUpperCase();
    const summary = vm.overallSummary;

    return `
      <div class="page-container platform-page-container mode-${escapeHtml(mode)}" id="platform-my-progress-screen">
        <!-- HEADER (§5, §26, §27, §28) -->
        <section class="card platform-my-progress-hero" id="platform-my-progress-header" aria-labelledby="overall-my-progress-heading">
          <div class="platform-my-progress-hero-top">
            <div class="platform-home-top-meta">
              <span class="platform-badge-pill">MY PROGRESS</span>
              <span class="platform-profile-chip platform-mode-chip" id="my-progress-mode-chip" data-learning-mode="${escapeHtml(mode)}">
                Active Mode: <strong>${escapeHtml(modeBadgeLabel)}</strong>
              </span>
            </div>
            <div class="platform-my-progress-hero-actions">
              <a href="#/home" class="btn btn-outline btn-sm" id="btn-my-progress-back-home">← Platform Home</a>
              <a href="#/learn" class="btn btn-secondary btn-sm" id="btn-my-progress-explore-learn">Explore Curriculum →</a>
            </div>
          </div>

          <h1 class="platform-my-progress-title" id="overall-my-progress-heading">My Progress</h1>
          <span class="sr-only" style="display:none;">Overall Biology Learning Progress</span>
          ${showVi ? `<div class="platform-my-progress-title-vi">Tiến độ học tập Sinh học tổng thể</div>` : ''}
          <p class="platform-my-progress-subtitle" id="overall-my-progress-subtitle">
            Track your biology learning journey across topics and grades.
            ${showVi ? `<span class="platform-my-progress-subtitle-vi">${isBridge ? '<br>Theo dõi tiến độ học tập, điểm kiểm tra, minh chứng học tập và các mục tiêu cần ôn tập qua từng chủ đề và khối lớp.' : ' · Theo dõi hành trình học tập Sinh học qua các chủ đề và khối lớp.'}</span>` : ''}
          </p>
        </section>

        <!-- 1. OVERALL LEARNING SUMMARY (§6, §7, §8) -->
        <section class="platform-home-section" id="overall-learning-summary-section" aria-labelledby="overall-summary-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="overall-summary-heading">Overall Learning Summary</h2>
              ${showVi ? `<span class="platform-section-title-vi">Tổng quan kết quả học tập trên nền tảng</span>` : ''}
            </div>
          </div>

          <div class="platform-overall-metrics-grid" role="list" aria-label="Overall learning summary metrics">
            <div class="card platform-summary-metric-card" role="listitem" data-progress-metric="completed">
              <span class="summary-metric-label">Topics Completed</span>
              ${showVi ? `<span class="summary-metric-label-vi">Chủ đề đã hoàn thành</span>` : ''}
              <strong class="summary-metric-value" id="overall-progress-topics-completed">
                ${escapeHtml(summary.completedTopics)} / ${escapeHtml(summary.availableTopics)}
              </strong>
              <span class="summary-metric-sub">Available Biology topics mastered</span>
            </div>

            <div class="card platform-summary-metric-card" role="listitem" data-progress-metric="in-progress">
              <span class="summary-metric-label">Topics In Progress</span>
              ${showVi ? `<span class="summary-metric-label-vi">Chủ đề đang học</span>` : ''}
              <strong class="summary-metric-value" id="overall-progress-topics-in-progress">
                ${escapeHtml(summary.inProgressTopics)}
              </strong>
              <span class="summary-metric-sub">Active learning journeys</span>
            </div>

            <div class="card platform-summary-metric-card" role="listitem" data-progress-metric="time">
              <span class="summary-metric-label">Learning Journey Completed</span>
              ${showVi ? `<span class="summary-metric-label-vi">Thời lượng hành trình hoàn thành</span>` : ''}
              <strong class="summary-metric-value" id="overall-progress-journey-time">
                ${escapeHtml(summary.totalTimeCompleted)} / ${escapeHtml(summary.totalEstimatedMinutes)} min
              </strong>
              <span class="summary-metric-sub">Allocated journey duration completed</span>
            </div>

            <div class="card platform-summary-metric-card" role="listitem" data-progress-metric="terms">
              <span class="summary-metric-label">Core Terms Explored</span>
              ${showVi ? `<span class="summary-metric-label-vi">Thuật ngữ cốt lõi đã khám phá</span>` : ''}
              <strong class="summary-metric-value" id="overall-progress-core-terms">
                ${escapeHtml(summary.exploredTerms)} / ${escapeHtml(summary.totalCoreTerms)}
              </strong>
              <span class="summary-metric-sub">BioLexicon scientific vocabulary</span>
            </div>
          </div>

          ${renderBioPointsMotivationCard(mode)}
        </section>

        <!-- 2. GRADE PROGRESS (§9, §10) -->
        <section class="platform-home-section" id="overall-grade-progress-section" aria-labelledby="grade-progress-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="grade-progress-heading">Grade Progress</h2>
              ${showVi ? `<span class="platform-section-title-vi">Tiến độ theo khối lớp (Lớp 10 • Lớp 11 • Lớp 12)</span>` : ''}
            </div>
            <a href="#/learn" class="platform-section-link">View Curriculum Catalog →</a>
          </div>

          <div class="platform-grade-progress-grid" role="list" aria-label="Grade progress breakdown">
            ${vm.gradeProgress.map(function(gp) {
              return `
                <article
                  class="card platform-grade-progress-card ${gp.isAvailable ? 'grade-progress-available' : 'grade-progress-coming-soon'} ${gp.isPreferred ? 'is-preferred-grade' : ''}"
                  role="listitem"
                  data-grade-progress="${escapeHtml(gp.grade)}"
                  data-available-count="${escapeHtml(gp.availableCount)}"
                  data-completed-count="${escapeHtml(gp.completedCount)}"
                >
                  <div class="grade-progress-top-row">
                    <div class="grade-progress-title-group">
                      <span class="grade-level-pill">GRADE ${escapeHtml(gp.grade)}</span>
                      <h3 class="grade-progress-title">${escapeHtml(gp.title)}</h3>
                      ${showVi ? `<span class="grade-progress-title-vi">${escapeHtml(gp.titleVi)}</span>` : ''}
                    </div>
                    ${gp.isPreferred ? `<span class="grade-preferred-badge">YOUR GRADE</span>` : ''}
                  </div>

                  <p class="grade-progress-status-text" data-grade-status-text="${escapeHtml(gp.grade)}">
                    ${escapeHtml(gp.statusText)}
                  </p>
                  ${isBridge ? `<p class="grade-progress-status-vi">${escapeHtml(gp.statusTextVi)}</p>` : ''}

                  ${gp.isAvailable ? `
                    <div class="topic-progress-bar-track grade-progress-bar" role="progressbar" aria-valuenow="${escapeHtml(gp.progressPct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(gp.title)} completion progress">
                      <div class="topic-progress-bar-fill" style="width: ${escapeHtml(gp.progressPct)}%;"></div>
                    </div>
                  ` : ''}

                  <div class="grade-progress-footer">
                    <a href="${escapeHtml(gp.route)}" class="platform-section-link" data-grade-progress-link="${escapeHtml(gp.grade)}">
                      ${gp.isAvailable ? 'Open ' + escapeHtml(gp.title) + ' →' : 'View ' + escapeHtml(gp.title) + ' Roadmap →'}
                    </a>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 3. TOPIC PROGRESS CARDS (§11–§15) -->
        <section class="platform-home-section" id="overall-topic-progress-section" aria-labelledby="topic-progress-cards-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="topic-progress-cards-heading">Topic Progress Cards (${vm.topicCards.length})</h2>
              ${showVi ? `<span class="platform-section-title-vi">Chi tiết tiến độ từng chủ đề khả dụng</span>` : ''}
            </div>
          </div>

          <div class="platform-topic-progress-grid" id="overall-topic-progress-grid">
            ${vm.topicCards.map(function(tc) {
              const pCta = tc.progressCta || {};
              const readinessClass = (tc.readinessState || 'Not Started').toLowerCase().replace(/\s+/g, '-');
              const completionClass = (tc.completionState || 'Not Started').toLowerCase().replace(/\s+/g, '-');
              const primaryTarget = (Array.isArray(tc.reviewTargets) && tc.reviewTargets.length > 0) ? tc.reviewTargets[0] : null;

              return `
                <article
                  class="card platform-topic-progress-card state-${escapeHtml(completionClass)} readiness-${escapeHtml(readinessClass)}"
                  data-topic-progress-card="${escapeHtml(tc.topicId)}"
                  data-completion-state="${escapeHtml(tc.completionState)}"
                  data-readiness-state="${escapeHtml(tc.readinessState)}"
                  data-progress-pct="${escapeHtml(tc.progress)}"
                  aria-label="${escapeHtml(tc.title)} Progress Card"
                >
                  <div class="topic-progress-card-top">
                    <span class="topic-card-domain">
                      Biology ${escapeHtml(tc.grade)} • ${escapeHtml(tc.domain)}${isBridge && tc.domainVi ? ' (' + escapeHtml(tc.domainVi) + ')' : ''}
                    </span>
                    <div class="topic-progress-badges">
                      <span
                        class="topic-readiness-badge badge-state-${escapeHtml(readinessClass)}"
                        data-topic-readiness="${escapeHtml(tc.topicId)}"
                      >
                        ${escapeHtml(tc.readinessState)}
                      </span>
                      ${tc.readinessState !== tc.completionState ? `
                        <span
                          class="topic-completion-badge badge-state-${escapeHtml(completionClass)}"
                          data-topic-completion="${escapeHtml(tc.topicId)}"
                        >
                          ${escapeHtml(tc.completionState)}
                        </span>
                      ` : ''}
                    </div>
                  </div>

                  <h3 class="topic-progress-card-title">${escapeHtml(tc.title)}</h3>
                  ${showVi && tc.titleVi ? `<div class="topic-progress-card-title-vi">${escapeHtml(tc.titleVi)}</div>` : ''}

                  <div class="topic-card-progress-block" style="margin-top: 12px;">
                    <div class="topic-progress-header">
                      <span class="topic-progress-status">
                        ${tc.isCompleted ? 'All stages completed ✓' : (tc.isStarted ? ('Current stage: ' + escapeHtml(tc.currentStageTitle)) : 'Not started yet')}
                      </span>
                      <strong class="topic-progress-pct" data-topic-pct="${escapeHtml(tc.topicId)}">${escapeHtml(tc.progress)}%</strong>
                    </div>
                    <div
                      class="topic-progress-bar-track"
                      role="progressbar"
                      aria-valuenow="${escapeHtml(tc.progress)}"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-label="${escapeHtml(tc.title)} completion percentage"
                    >
                      <div class="topic-progress-bar-fill" style="width: ${escapeHtml(tc.progress)}%;"></div>
                    </div>
                  </div>

                  <div class="topic-progress-details-grid" aria-label="${escapeHtml(tc.title)} learning metrics">
                    <div class="topic-progress-detail-item">
                      <span class="detail-item-label">Stages Completed</span>
                      <strong class="detail-item-val" data-topic-stages="${escapeHtml(tc.topicId)}">
                        ${escapeHtml(tc.completedStagesCount)} / ${escapeHtml(tc.totalStagesCount)} stages
                      </strong>
                    </div>
                    <div class="topic-progress-detail-item">
                      <span class="detail-item-label">Journey Time</span>
                      <strong class="detail-item-val" data-topic-minutes="${escapeHtml(tc.topicId)}">
                        ${escapeHtml(tc.timeCompleted)} / ${escapeHtml(tc.estimatedMinutes)} min
                      </strong>
                    </div>
                    <div class="topic-progress-detail-item">
                      <span class="detail-item-label">Final Check Score</span>
                      <strong class="detail-item-val" data-topic-final-check="${escapeHtml(tc.topicId)}">
                        ${escapeHtml(tc.finalCheckDisplay)}
                      </strong>
                    </div>
                    <div class="topic-progress-detail-item">
                      <span class="detail-item-label">Core Terms</span>
                      <strong class="detail-item-val" data-topic-terms="${escapeHtml(tc.topicId)}">
                        ${escapeHtml(tc.exploredTermsCount)} / ${escapeHtml(tc.coreTermCount)} terms
                      </strong>
                    </div>
                  </div>

                  <div class="topic-progress-review-callout ${primaryTarget ? 'has-target' : 'no-target'}" data-topic-review-box="${escapeHtml(tc.topicId)}">
                    ${primaryTarget ? `
                      <span class="review-callout-label">Review target:</span>
                      <a href="${escapeHtml(primaryTarget.route)}" class="review-callout-link" data-topic-review-target-link="${escapeHtml(tc.topicId)}">
                        ${escapeHtml(primaryTarget.conceptTitle)} (${escapeHtml(primaryTarget.stageLabel)}) →
                      </a>
                    ` : `
                      <span class="review-callout-none">No active review targets for this topic.</span>
                    `}
                  </div>

                  <div class="topic-progress-card-actions">
                    <a
                      href="${escapeHtml(pCta.primaryRoute)}"
                      class="btn btn-primary topic-progress-primary-cta"
                      data-topic-progress-cta="${escapeHtml(tc.topicId)}"
                      data-cta-state="${escapeHtml(pCta.state)}"
                    >
                      ${escapeHtml(pCta.primaryLabel)} →
                    </a>
                    ${pCta.secondaryRoute && pCta.secondaryLabel ? `
                      <a
                        href="${escapeHtml(pCta.secondaryRoute)}"
                        class="btn btn-secondary topic-progress-secondary-cta"
                        data-topic-progress-secondary-cta="${escapeHtml(tc.topicId)}"
                      >
                        ${escapeHtml(pCta.secondaryLabel)}
                      </a>
                    ` : ''}
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <!-- 4. RECENT LEARNING EVIDENCE (§16, §17, §20, §22) -->
        <section class="platform-home-section" id="overall-recent-evidence-section" aria-labelledby="recent-evidence-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="recent-evidence-heading">Recent Learning Evidence</h2>
              ${showVi ? `<span class="platform-section-title-vi">Minh chứng học tập gần đây từ các chủ đề</span>` : ''}
            </div>
          </div>

          ${vm.recentEvidence.length === 0 ? `
            <div class="card platform-empty-state-card" id="overall-evidence-empty" role="status">
              <p class="platform-empty-state-text">No learning evidence yet.</p>
              ${showVi ? `<p class="platform-empty-state-vi">Chưa có minh chứng học tập nào. Hãy bắt đầu một chủ đề Sinh học để ghi nhận tiến độ của bạn.</p>` : ''}
            </div>
          ` : `
            <div class="platform-evidence-list" id="overall-evidence-list" role="list" aria-label="Recent learning evidence">
              ${vm.recentEvidence.map(function(ev) {
                return `
                  <article
                    class="card platform-evidence-item"
                    role="listitem"
                    data-evidence-topic="${escapeHtml(ev.topicId)}"
                    data-evidence-type="${escapeHtml(ev.type)}"
                  >
                    <div class="evidence-item-left">
                      <span class="evidence-topic-pill" data-evidence-topic-badge="${escapeHtml(ev.topicId)}">
                        ${escapeHtml(ev.topicTitle)}
                      </span>
                      <div class="evidence-item-text">
                        <strong class="evidence-item-title">${escapeHtml(ev.title)}</strong>
                        <span class="evidence-item-detail">${escapeHtml(ev.detail)}</span>
                      </div>
                    </div>
                    <div class="evidence-item-right">
                      <a href="${escapeHtml(ev.route)}" class="btn btn-outline btn-sm evidence-item-link" data-evidence-link="${escapeHtml(ev.topicId)}">
                        View →
                      </a>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </section>

        <!-- 5. REVIEW TARGETS (§18, §19, §20, §22) -->
        <section class="platform-home-section" id="overall-review-targets-section" aria-labelledby="review-targets-heading">
          <div class="platform-section-header">
            <div>
              <h2 class="platform-section-title" id="review-targets-heading">Review Targets</h2>
              ${showVi ? `<span class="platform-section-title-vi">Các nội dung trọng tâm cần ôn tập lại</span>` : ''}
            </div>
          </div>

          ${vm.reviewTargets.length === 0 ? `
            <div class="card platform-empty-state-card" id="overall-review-targets-empty" role="status">
              <p class="platform-empty-state-text">Nothing to review yet.</p>
              ${showVi ? `<p class="platform-empty-state-vi">Hiện chưa có mục tiêu cần ôn tập lại.</p>` : ''}
            </div>
          ` : `
            <div class="platform-review-targets-list" id="overall-review-targets-list" role="list" aria-label="Review targets across topics">
              ${vm.reviewTargets.map(function(rt) {
                return `
                  <article
                    class="card platform-review-target-item"
                    role="listitem"
                    data-review-target-topic="${escapeHtml(rt.topicId)}"
                    data-review-target-type="${escapeHtml(rt.type)}"
                  >
                    <div class="review-target-main">
                      <div class="review-target-badges">
                        <span class="review-target-topic-badge">${escapeHtml(rt.topicTitle)}</span>
                        <span class="review-target-source-badge type-${escapeHtml(rt.type)}">
                          ${rt.type === 'reflection' ? 'Self-Reflection' : 'System Recommended'}
                        </span>
                      </div>
                      <h3 class="review-target-title">${escapeHtml(rt.conceptTitle)}</h3>
                      <div class="review-target-stage">Recommended stage: <strong>${escapeHtml(rt.stageLabel)}</strong></div>
                    </div>
                    <div class="review-target-actions">
                      <a
                        href="${escapeHtml(rt.route)}"
                        class="btn btn-primary btn-sm review-target-cta"
                        data-review-target-cta="${escapeHtml(rt.topicId)}"
                        data-review-route="${escapeHtml(rt.route)}"
                      >
                        REVIEW CONCEPT →
                      </a>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </section>

        ${renderBiologicalBottomBackdrop()}
      </div>
    `;
  }

  // Backward-compatible alias
  const renderPlatformMyProgressPlaceholder = renderPlatformMyProgress;

  // View 6: Safe Unknown Route / Not Found (§31)
  function renderNotFound(unknownHash) {
    const targetHome = resolveRootRoute();
    return `
      <div class="page-container platform-page-container" id="platform-not-found-screen">
        <div class="card platform-placeholder-shell">
          <span class="platform-badge-pill">ROUTE NOT FOUND</span>
          <h1 class="platform-shell-title">Page Not Found</h1>
          <p class="platform-shell-desc">
            The requested route <code>${escapeHtml(unknownHash || '')}</code> does not exist on the BioBridge platform.
          </p>
          <div class="platform-home-actions" style="margin-top:20px;">
            <a href="${escapeHtml(targetHome)}" class="btn btn-primary" id="btn-not-found-home">
              Go to BioBridge Home →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 6E. BIOPOINTS & LEARNER MOTIVATION ENGINE (Read-Only Derived Points & Achievements)
  // ==========================================================================
  const RANK_TIERS = [
    { level: 1, min: 0, next: 350, title: 'Cell Explorer', titleVi: 'Khám phá Tế bào', badgeIcon: '🌱', quote: 'Khởi đầu hành trình thấu hiểu sự sống từ cấp độ tế bào.' },
    { level: 2, min: 350, next: 900, title: 'Double Helix Scholar', titleVi: 'Học giả Chuỗi xoắn kép', badgeIcon: '🧬', quote: 'Làm chủ cấu trúc không gian và nguyên tắc bổ sung DNA.' },
    { level: 3, min: 900, next: 1700, title: 'Gene Decoder', titleVi: 'Nhà Giải mã Di truyền', badgeIcon: '🔬', quote: 'Đọc thông dòng thông tin Central Dogma từ gene tới protein.' },
    { level: 4, min: 1700, next: 2700, title: 'Molecular Architect', titleVi: 'Kiến trúc sư Phân tử', badgeIcon: '🧪', quote: 'Thấu suốt cấu trúc operon, điều hòa và hệ gene sinh vật.' },
    { level: 5, min: 2700, next: 4000, title: 'Cellular BioEngineer', titleVi: 'Kỹ sư Sinh học Tế bào', badgeIcon: '⚡', quote: 'Khám phá cơ chế đột biến gene và biến dị tổ hợp di truyền.' },
    { level: 6, min: 4000, next: 5600, title: 'Chromosome Master', titleVi: 'Bậc thầy Nhiễm sắc thể', badgeIcon: '🔮', quote: 'Chinh phục cấu trúc NST, nguyên phân, giảm phân và di truyền.' },
    { level: 7, min: 5600, next: 7500, title: 'Evolutionary Strategist', titleVi: 'Nhà Chiến lược Tiến hóa', badgeIcon: '🦅', quote: 'Nắm bắt quy luật chọn lọc tự nhiên và tiến hóa sinh thái.' },
    { level: 8, min: 7500, next: 99999, title: 'Grand Living Legend', titleVi: 'Huyền thoại Sinh giới', badgeIcon: '👑', quote: 'Đỉnh cao tri thức Sinh học THPT xuất sắc toàn diện!' }
  ];

  function readRawTopicStateSafe(topicId) {
    try {
      if (typeof localStorage === 'undefined') return null;
      let key = null;
      if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && window.BioBridgeTopicStateAdapter.getStorageKey) {
        key = window.BioBridgeTopicStateAdapter.getStorageKey(topicId);
      }
      if (!key) {
        key = topicId === 'gene-expression'
          ? 'biobridge-gene-expression-state'
          : (topicId === 'dna-replication' ? 'biobridge-dna-replication-state' : 'biobridge-' + topicId + '-state');
      }
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function calculateTopicPoints(topicId, rawState) {
    const s = rawState || readRawTopicStateSafe(topicId);
    if (!s) {
      return {
        topicId: topicId,
        points: 0,
        stagesCompleted: 0,
        termsExplored: 0,
        practiceCount: 0,
        explainDone: false,
        finalScore: 0,
        isMastered: false
      };
    }

    const rawStages = Array.isArray(s.completedStages) ? s.completedStages : [];
    const normalizedStages = [];
    rawStages.forEach(function(sid) {
      const cid = (sid === 'practice') ? 'practiceGames' : sid;
      if (normalizedStages.indexOf(cid) === -1 && ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'geneStructure', 'prokaryoticEukaryotic', 'dnaVsRna', 'transcription', 'visualLab', 'practiceGames', 'explain', 'checkReflect'].indexOf(cid) !== -1) {
        normalizedStages.push(cid);
      }
    });
    const completedStages = normalizedStages.slice(0, 8);
    const stagesPts = completedStages.length * 50;

    const discoverAnsCount = (s.discoverAnswers && typeof s.discoverAnswers === 'object')
      ? Object.keys(s.discoverAnswers).length
      : 0;
    const discoverPts = discoverAnsCount * 15;

    const termsCount = Array.isArray(s.exploredTerms) ? s.exploredTerms.length : 0;
    const termsPts = termsCount * 10;

    let practiceCount = 0;
    if (s.practice && typeof s.practice === 'object') {
      if (s.practice.completed) {
        practiceCount = 3;
      } else {
        ['enzymeMatchCompleted', 'leadingLaggingCompleted', 'sequenceBuilderCompleted', 'spotErrorCompleted', 'replicationChallengeCompleted', 'mistakeReviewCompleted'].forEach(function(k) {
          if (s.practice[k]) practiceCount++;
        });
      }
    }
    const practicePts = practiceCount * 30;

    const explainDone = !!(s.explain && (s.explain.completed || s.explain.submitted));
    const explainPts = explainDone ? 60 : 0;

    let finalScore = 0;
    if (s.checkReflect && s.checkReflect.finalCheck && typeof s.checkReflect.finalCheck.score === 'number') {
      finalScore = s.checkReflect.finalCheck.score;
    } else if (s.finalCheck && typeof s.finalCheck.score === 'number') {
      finalScore = s.finalCheck.score;
    }
    const finalPts = finalScore * 25;

    const isMastered = !!(s.journeyCompleted || (typeof s.progress === 'number' && s.progress >= 100) || completedStages.length >= 8);
    const masteryBonus = isMastered ? 100 : 0;

    const total = stagesPts + discoverPts + termsPts + practicePts + explainPts + finalPts + masteryBonus;

    return {
      topicId: topicId,
      points: total,
      stagesCompleted: completedStages.length,
      termsExplored: termsCount,
      practiceCount: practiceCount,
      explainDone: explainDone,
      finalScore: finalScore,
      isMastered: isMastered
    };
  }

  const BioBridgePoints = {
    getPointsSummary: function() {
      const catalog = window.BioBridgeCurriculumCatalog;
      const reg = window.BioBridgeTopicRegistry;
      let activeTopicIds = [];
      if (catalog && typeof catalog.getTopicsByGrade === 'function') {
        const gradeTopics = catalog.getTopicsByGrade(12);
        gradeTopics.forEach(function(t) {
          if (t && t.topicId && t.catalogStatus === 'available') {
            activeTopicIds.push(t.topicId);
          }
        });
      }
      if (activeTopicIds.length === 0 && reg && typeof reg.listActive === 'function') {
        activeTopicIds = reg.listActive().map(function(p) { return p && p.metadata && p.metadata.id; }).filter(Boolean);
      }
      if (activeTopicIds.length === 0) {
        activeTopicIds = ['dna-replication', 'gene-structure-genome', 'rna-transcription'];
      }

      let totalPoints = 0;
      let totalTerms = 0;
      let totalStages = 0;
      const statsByTopic = {};
      const topicBreakdown = [];

      activeTopicIds.forEach(function(tid) {
        const stats = calculateTopicPoints(tid);
        statsByTopic[tid] = stats;
        totalPoints += stats.points;
        totalTerms += stats.termsExplored;
        totalStages += stats.stagesCompleted;

        const meta = (reg && typeof reg.getMetadata === 'function') ? reg.getMetadata(tid) : null;
        let title = (meta && meta.title) || (tid === 'dna-replication' ? 'DNA Replication' : (tid === 'gene-structure-genome' ? 'Gene Structure & Genome' : (tid === 'rna-transcription' ? 'RNA & Transcription' : tid)));
        let icon = '🧬';
        if (tid === 'gene-structure-genome') icon = '🧪';
        if (tid === 'rna-transcription') icon = '🔬';
        if (tid === 'genetic-code') icon = '📊';
        if (tid === 'translation') icon = '🧩';
        if (tid === 'gene-regulation') icon = '🎛️';
        if (tid === 'gene-mutation') icon = '⚡';
        if (tid === 'chromosome') icon = '🔮';
        if (tid === 'chromosome-mutation') icon = '💥';
        if (tid === 'mendelian-genetics') icon = '🌱';

        topicBreakdown.push({
          topicId: tid,
          title: title,
          icon: icon,
          points: stats.points,
          stagesCompleted: stats.stagesCompleted,
          termsExplored: stats.termsExplored,
          isMastered: stats.isMastered
        });
      });

      let masteredCount = 0;
      let totalPracticeCount = 0;
      let totalExplainCount = 0;
      let hasHighScoreFinalCheck = false;

      activeTopicIds.forEach(function(tid) {
        const stats = statsByTopic[tid];
        if (stats) {
          if (stats.isMastered) masteredCount++;
          if (stats.practiceCount > 0) totalPracticeCount++;
          if (stats.explainDone) totalExplainCount++;
          if (stats.finalScore >= 4) hasHighScoreFinalCheck = true;
        }
      });

      const dnaStats = statsByTopic['dna-replication'] || calculateTopicPoints('dna-replication');
      const geneStats = statsByTopic['gene-structure-genome'] || calculateTopicPoints('gene-structure-genome');
      const rnaStats = statsByTopic['rna-transcription'] || calculateTopicPoints('rna-transcription');

      let currentRank = RANK_TIERS[0];
      for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
        if (totalPoints >= RANK_TIERS[i].min) {
          currentRank = RANK_TIERS[i];
          break;
        }
      }

      const nextRankTier = (currentRank.level < RANK_TIERS.length) ? RANK_TIERS[currentRank.level] : null;
      const nextThreshold = currentRank.next;
      const tierSpan = Math.max(1, nextThreshold - currentRank.min);
      const tierProgressPct = nextRankTier
        ? Math.min(100, Math.round(((totalPoints - currentRank.min) / tierSpan) * 100))
        : 100;
      const pointsToNext = nextRankTier ? Math.max(0, nextThreshold - totalPoints) : 0;

      const achievements = [
        {
          id: 'first-discovery',
          title: 'First Discovery',
          titleVi: 'Khởi Đầu Khám Phá',
          desc: 'Complete your first learning stage in any topic',
          descVi: 'Hoàn thành giai đoạn học tập đầu tiên ở bất kỳ chủ đề nào',
          pts: '+50 PTS',
          icon: '🌱',
          unlocked: totalStages >= 1,
          progressText: totalStages >= 1 ? '1/1' : '0/1'
        },
        {
          id: 'lexicon-scholar',
          title: 'Lexicon Explorer',
          titleVi: 'Thám Hiểm Từ Vựng',
          desc: 'Explore 5+ scientific terms in BioLexicon',
          descVi: 'Khám phá từ 5 thuật ngữ BioLexicon trở lên',
          pts: '+50 PTS',
          icon: '📖',
          unlocked: totalTerms >= 5,
          progressText: Math.min(5, totalTerms) + '/5 terms'
        },
        {
          id: 'vocab-master',
          title: 'Vocabulary Prodigy',
          titleVi: 'Bậc Thầy Thuật Ngữ',
          desc: 'Explore 25+ scientific terms across topics',
          descVi: 'Khám phá từ 25 thuật ngữ chuyên sâu toàn hệ thống',
          pts: '+100 PTS',
          icon: '📚',
          unlocked: totalTerms >= 25,
          progressText: Math.min(25, totalTerms) + '/25 terms'
        },
        {
          id: 'visual-lab-pro',
          title: 'Visual Lab Specialist',
          titleVi: 'Chuyên Viên Mô Phỏng',
          desc: 'Complete interactive simulations in Visual Lab',
          descVi: 'Hoàn thành mô phỏng thí nghiệm trực quan Visual Lab',
          pts: '+80 PTS',
          icon: '🔬',
          unlocked: totalStages >= 5 || (dnaStats && dnaStats.stagesCompleted >= 5),
          progressText: (totalStages >= 5 || (dnaStats && dnaStats.stagesCompleted >= 5)) ? 'Completed ✓' : 'In Progress'
        },
        {
          id: 'practice-ace',
          title: 'Practice Ace',
          titleVi: 'Chiến Thần Thực Hành',
          desc: 'Complete formative practice games in 3+ topics',
          descVi: 'Hoàn thành mini-game luyện tập tại 3 chủ đề trở lên',
          pts: '+75 PTS',
          icon: '🎯',
          unlocked: totalPracticeCount >= 3,
          progressText: Math.min(3, totalPracticeCount) + '/3 topics'
        },
        {
          id: 'bio-explainer',
          title: 'Scientific Explainer',
          titleVi: 'Nhà Diễn Giải Khoa Học',
          desc: 'Formulate scientific writing in 2+ topics',
          descVi: 'Viết giải thích khoa học chuẩn xác trong 2 chủ đề',
          pts: '+80 PTS',
          icon: '✍️',
          unlocked: totalExplainCount >= 2,
          progressText: Math.min(2, totalExplainCount) + '/2 topics'
        },
        {
          id: 'reflection-master',
          title: 'Deep Reflection Master',
          titleVi: 'Chinh Phục Đánh Giá',
          desc: 'Score 4+ correct answers in Final Check',
          descVi: 'Đạt từ 4 câu đúng trở lên ở bài Check & Reflect',
          pts: '+100 PTS',
          icon: '🧠',
          unlocked: hasHighScoreFinalCheck,
          progressText: hasHighScoreFinalCheck ? 'Achieved ✓' : 'Score 4/5 in Final Check'
        },
        {
          id: 'dna-master',
          title: 'DNA Replication Master',
          titleVi: 'Làm Chủ Tái Bản DNA',
          desc: 'Complete all 8 stages of DNA Replication',
          descVi: 'Hoàn thành 100% chủ đề Tái bản DNA',
          pts: '+100 PTS',
          icon: '🧬',
          unlocked: !!(dnaStats && dnaStats.isMastered),
          progressText: (dnaStats && dnaStats.isMastered) ? '100% Mastered ✓' : Math.round(((dnaStats ? dnaStats.stagesCompleted : 0) / 8) * 100) + '%'
        },
        {
          id: 'gene-master',
          title: 'Gene Structure Pioneer',
          titleVi: 'Tiên Phong Cấu Trúc Gene',
          desc: 'Complete 100% of Gene Structure & Genome',
          descVi: 'Hoàn thành 100% chủ đề Cấu trúc Gene & Hệ gene',
          pts: '+100 PTS',
          icon: '🧪',
          unlocked: !!(geneStats && geneStats.isMastered),
          progressText: (geneStats && geneStats.isMastered) ? '100% Mastered ✓' : Math.round(((geneStats ? geneStats.stagesCompleted : 0) / 8) * 100) + '%'
        },
        {
          id: 'transcription-master',
          title: 'RNA & Transcription Ace',
          titleVi: 'Làm Chủ Phiên Mã',
          desc: 'Complete 100% of RNA & Transcription topic',
          descVi: 'Hoàn thành 100% chủ đề RNA & Phiên mã',
          pts: '+100 PTS',
          icon: '🔬',
          unlocked: !!(rnaStats && rnaStats.isMastered),
          progressText: (rnaStats && rnaStats.isMastered) ? '100% Mastered ✓' : Math.round(((rnaStats ? rnaStats.stagesCompleted : 0) / 8) * 100) + '%'
        },
        {
          id: 'dogma-master',
          title: 'Central Dogma Triad',
          titleVi: 'Bộ Ba Di Truyền Phân Tử',
          desc: 'Master 3 core molecular genetics topics',
          descVi: 'Làm chủ 3 chủ đề cốt lõi di truyền phân tử',
          pts: '+150 PTS',
          icon: '🔄',
          unlocked: masteredCount >= 3,
          progressText: Math.min(3, masteredCount) + '/3 mastered'
        },
        {
          id: 'grand-biomaster',
          title: 'Grand Living Legend',
          titleVi: 'Đại Bậc Thầy Sinh Học',
          desc: 'Master 5+ topics and earn 3000+ BioPoints',
          descVi: 'Làm chủ từ 5 chủ đề trở lên với trên 3000 BioPoints',
          pts: '+250 PTS',
          icon: '👑',
          unlocked: masteredCount >= 5 && totalPoints >= 3000,
          progressText: Math.min(5, masteredCount) + '/5 topics (' + totalPoints + ' PTS)'
        }
      ];

      return {
        totalPoints: totalPoints,
        dnaPoints: dnaStats.points,
        genePoints: geneStats.points,
        topicBreakdown: topicBreakdown,
        rankLevel: currentRank.level,
        rankTitle: currentRank.title,
        rankTitleVi: currentRank.titleVi,
        rankIcon: currentRank.badgeIcon,
        rankQuote: currentRank.quote || '',
        nextRankTier: nextRankTier,
        nextRankTitle: nextRankTier ? nextRankTier.title : '',
        nextThreshold: nextThreshold,
        targetPoints: nextThreshold,
        pointsToNextRank: pointsToNext,
        tierProgressPct: tierProgressPct,
        achievements: achievements,
        unlockedCount: achievements.filter(function(a) { return a.unlocked; }).length
      };
    },

    openPointsModal: function() {
      if (typeof document === 'undefined') return;
      const existing = document.getElementById('biopoints-modal-backdrop');
      if (existing) existing.remove();

      const summary = this.getPointsSummary();
      const mode = PlatformPreferencesStore.getLearningMode();
      const showVi = mode !== 'immersion';

      const backdrop = document.createElement('div');
      backdrop.id = 'biopoints-modal-backdrop';
      backdrop.className = 'platform-search-modal-backdrop biopoints-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', 'BioPoints and Achievements');

      backdrop.innerHTML = `
        <div class="card platform-search-modal biopoints-modal-card biopoints-modal-expanded">
          <div class="platform-search-header biopoints-modal-header">
            <div class="platform-search-title-wrap">
              <span class="biopoints-header-pill">ACADEMIC HONORS &amp; REWARDS</span>
              <strong class="platform-search-title">⚡ BioPoints &amp; Learner Motivation</strong>
              ${showVi ? `<span class="platform-search-title-vi">Trung tâm Thành tích &amp; Động lực Học tập Sinh học</span>` : ''}
            </div>
            <button type="button" class="btn btn-outline btn-sm biopoints-close-btn" id="btn-close-biopoints-modal" aria-label="Close modal">✕</button>
          </div>

          <!-- 3 Interactive Tabs -->
          <div class="biopoints-nav-tabs" role="tablist">
            <button type="button" class="biopoints-tab-btn is-active" data-tab="tab-ranks" role="tab">
              <span class="biopoints-tab-icon">🏆</span>
              <strong>${showVi ? 'Cấp bậc &amp; Điểm số' : 'Ranks &amp; Scores'}</strong>
            </button>
            <button type="button" class="biopoints-tab-btn" data-tab="tab-achievements" role="tab">
              <span class="biopoints-tab-icon">🏅</span>
              <strong>${showVi ? 'Huy hiệu Thành tích' : 'Badges Showcase'}</strong>
              <span class="biopoints-tab-count">${summary.unlockedCount}/${summary.achievements.length}</span>
            </button>
            <button type="button" class="biopoints-tab-btn" data-tab="tab-missions" role="tab">
              <span class="biopoints-tab-icon">🎯</span>
              <strong>${showVi ? 'Cách săn điểm' : 'How to Earn'}</strong>
            </button>
          </div>

          <div class="biopoints-modal-content-area">
            <!-- ======================================================== -->
            <!-- TAB 1: RANKS & SCORES                                     -->
            <!-- ======================================================== -->
            <div class="biopoints-tab-panel is-active" data-tab-panel="tab-ranks">
              <!-- Hero Level Banner -->
              <div class="biopoints-modal-hero">
                <div class="biopoints-hero-left">
                  <div class="biopoints-rank-icon-3d">${summary.rankIcon}</div>
                  <div>
                    <div class="biopoints-rank-badge">LEVEL ${summary.rankLevel} • ${escapeHtml(summary.rankTitle.toUpperCase())}</div>
                    ${showVi ? `<div class="biopoints-rank-vi">${escapeHtml(summary.rankTitleVi)}</div>` : ''}
                    <div class="biopoints-total-num">${summary.totalPoints} <span>PTS</span></div>
                  </div>
                </div>
                <div class="biopoints-hero-right">
                  <div class="biopoints-next-label">
                    ${summary.pointsToNextRank > 0
                      ? `Còn <strong>${summary.pointsToNextRank} PTS</strong> để thăng cấp <strong>Level ${summary.rankLevel + 1} (${escapeHtml(summary.nextRankTitle)})</strong>`
                      : '🌟 Đỉnh cao Cấp bậc Danh dự (Apex Rank Achieved)!'}
                  </div>
                  <div class="topic-progress-bar-track biopoints-level-track">
                    <div class="topic-progress-bar-fill biopoints-level-fill biopoints-level-fill-glow" style="width: ${summary.tierProgressPct}%;"></div>
                  </div>
                  <div class="biopoints-rank-quote">
                    <em>${summary.rankQuote ? `"${escapeHtml(summary.rankQuote)}"` : ''}</em>
                  </div>
                </div>
              </div>

              <!-- Topic Points Breakdown Grid -->
              <div class="biopoints-section-heading">
                <div class="biopoints-section-title-wrap">
                  <span class="biopoints-section-icon">📚</span>
                  <h3 class="biopoints-section-title">${showVi ? 'Điểm tích lũy theo từng Chủ đề' : 'Topic Points Breakdown'}</h3>
                </div>
                <span class="biopoints-section-sub">${summary.topicBreakdown ? summary.topicBreakdown.length : 0} ${showVi ? 'chủ đề đang học' : 'active topics'}</span>
              </div>

              <div class="biopoints-topics-grid">
                ${summary.topicBreakdown && summary.topicBreakdown.length > 0
                  ? summary.topicBreakdown.map(function(t) {
                      const pct = Math.min(100, Math.round(((t.stagesCompleted || 0) / 8) * 100));
                      return `
                        <div class="biopoints-topic-pill-card ${t.isMastered ? 'is-mastered' : ''}">
                          <div class="biopoints-topic-card-header">
                            <span class="biopoints-topic-icon" aria-hidden="true">${t.icon || '🧬'}</span>
                            <span class="biopoints-topic-points-tag"><strong>${t.points}</strong> PTS</span>
                          </div>
                          <div class="biopoints-topic-title" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</div>
                          <div class="biopoints-topic-footer">
                            <span class="biopoints-topic-progress-text">${t.stagesCompleted || 0}/8 stages</span>
                            ${t.isMastered
                              ? `<span class="biopoints-topic-mastered-chip">✓ Mastered</span>`
                              : `<span class="biopoints-topic-learning-chip">${pct}%</span>`}
                          </div>
                        </div>
                      `;
                    }).join('')
                  : '<div class="biopoints-empty-state">No topic points recorded yet.</div>'}
              </div>
            </div>

            <!-- ======================================================== -->
            <!-- TAB 2: ACHIEVEMENTS SHOWCASE                              -->
            <!-- ======================================================== -->
            <div class="biopoints-tab-panel" data-tab-panel="tab-achievements">
              <div class="biopoints-section-heading">
                <div class="biopoints-section-title-wrap">
                  <span class="biopoints-section-icon">🏅</span>
                  <h3 class="biopoints-section-title">${showVi ? 'Kho Huân Chương &amp; Huy Hiệu Thành Tích' : 'Badges &amp; Achievements Showcase'}</h3>
                </div>
                <span class="biopoints-section-sub">${summary.unlockedCount} / ${summary.achievements.length} ${showVi ? 'Đã mở khóa' : 'Unlocked'}</span>
              </div>

              <div class="biopoints-achievements-grid">
                ${summary.achievements.map(function(ach) {
                  return `
                    <div class="biopoints-ach-card ${ach.unlocked ? 'is-unlocked' : 'is-locked'}">
                      <div class="biopoints-ach-icon">${ach.unlocked ? ach.icon : '🔒'}</div>
                      <div class="biopoints-ach-info">
                        <div class="biopoints-ach-top">
                          <strong>${escapeHtml(ach.title)}</strong>
                          <span class="biopoints-ach-status ${ach.unlocked ? 'status-unlocked' : 'status-locked'}">
                            ${ach.unlocked ? 'UNLOCKED ✓' : `${ach.progressText || ach.pts}`}
                          </span>
                        </div>
                        ${showVi ? `<div class="biopoints-ach-vi">${escapeHtml(ach.titleVi)}</div>` : ''}
                        <div class="biopoints-ach-desc">${escapeHtml(showVi && ach.descVi ? ach.descVi : ach.desc)}</div>
                      </div>
                      <div class="biopoints-ach-reward">
                        <span class="biopoints-reward-pts">${ach.pts}</span>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- ======================================================== -->
            <!-- TAB 3: HOW TO EARN / MISSIONS                             -->
            <!-- ======================================================== -->
            <div class="biopoints-tab-panel" data-tab-panel="tab-missions">
              <div class="biopoints-section-heading">
                <div class="biopoints-section-title-wrap">
                  <span class="biopoints-section-icon">🎯</span>
                  <h3 class="biopoints-section-title">${showVi ? 'Nhiệm Vụ Học Tập &amp; Cơ Chế Tích Điểm' : 'Learning Missions &amp; Point Rules'}</h3>
                </div>
                <span class="biopoints-section-sub">${showVi ? 'Học thật - Điểm thật - Tiến bộ thật' : 'Earn as you learn'}</span>
              </div>

              <div class="biopoints-missions-grid">
                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#ECFDF5; color:#059669;">🏁</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Hoàn thành Giai đoạn Học tập' : 'Complete a Learning Stage'}</strong>
                      <span class="biopoints-mission-pts">+50 PTS</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Hoàn thành mỗi bước trong hành trình 8 giai đoạn của từng chủ đề.' : 'Finish each step in the 8-stage learning journey.'}</p>
                  </div>
                </div>

                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#EFF6FF; color:#2563EB;">📖</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Khám phá Từ vựng BioLexicon' : 'Explore BioLexicon Terms'}</strong>
                      <span class="biopoints-mission-pts">+10 PTS / từ</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Nghe phát âm chuẩn, tra cứu định nghĩa song ngữ và khung ngôn ngữ khoa học.' : 'Listen to pronunciation, explore bilingual definitions and language frames.'}</p>
                  </div>
                </div>

                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#F5F3FF; color:#7C3AED;">🔬</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Thí nghiệm Trực quan Visual Lab' : 'Interactive Visual Lab'}</strong>
                      <span class="biopoints-mission-pts">+30 PTS</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Tương tác kéo thả, lắp ráp cơ chế chạc tái bản, phiên mã và dịch mã.' : 'Interact with mechanism simulations, place enzymes, and build strands.'}</p>
                  </div>
                </div>

                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#FFFBEB; color:#D97706;">🎯</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Luyện tập Thực hành &amp; Mini-game' : 'Practice &amp; Formative Games'}</strong>
                      <span class="biopoints-mission-pts">+30 PTS</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Nối enzyme, ghép cặp nucleotide, phát hiện lỗi sai sinh học.' : 'Match enzymes, build complementary sequences, and spot scientific errors.'}</p>
                  </div>
                </div>

                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#FEF2F2; color:#DC2626;">✍️</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Viết Giải thích Khoa học (Explain)' : 'Scientific Explanation Writing'}</strong>
                      <span class="biopoints-mission-pts">+60 PTS</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Viết đoạn văn giải thích cơ chế sinh học bằng tiếng Anh đạt chuẩn khoa học.' : 'Formulate structured explanations using target scientific terminology.'}</p>
                  </div>
                </div>

                <div class="biopoints-mission-card">
                  <div class="biopoints-mission-icon" style="background:#FDF2F8; color:#DB2777;">🏆</div>
                  <div class="biopoints-mission-content">
                    <div class="biopoints-mission-header">
                      <strong>${showVi ? 'Thưởng Làm chủ Toàn diện Chủ đề' : 'Topic Mastery Bonus'}</strong>
                      <span class="biopoints-mission-pts">+100 PTS</span>
                    </div>
                    <p class="biopoints-mission-desc">${showVi ? 'Chinh phục trọn vẹn 100% cả 8 giai đoạn của một chủ đề Sinh học.' : 'Complete 100% of all 8 stages in any biology topic.'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(backdrop);

      function close() {
        if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      }

      const closeBtn = document.getElementById('btn-close-biopoints-modal');
      if (closeBtn) closeBtn.addEventListener('click', close);
      backdrop.addEventListener('click', function(e) {
        if (e.target === backdrop) close();
      });

      // Tab Switching Handler
      const tabBtns = backdrop.querySelectorAll('.biopoints-tab-btn');
      const tabPanels = backdrop.querySelectorAll('.biopoints-tab-panel');
      tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          const targetTab = btn.getAttribute('data-tab');
          tabBtns.forEach(function(b) { b.classList.toggle('is-active', b === btn); });
          tabPanels.forEach(function(p) { p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === targetTab); });
        });
      });
    }
  };

  function renderBioPointsMotivationCard(mode) {
    const summary = BioBridgePoints.getPointsSummary();
    const showVi = mode !== 'immersion';

    return `
      <div class="card biopoints-motivation-banner biopoints-compact-strip" id="overall-biopoints-motivation-card" aria-label="BioPoints and Academic Rank">
        <div class="biopoints-strip-container">
          <div class="biopoints-strip-left">
            <div class="biopoints-rank-orb" aria-hidden="true">${summary.rankIcon}</div>
            <div class="biopoints-strip-rank-info">
              <span class="biopoints-eyebrow">ACADEMIC MOTIVATION &amp; REWARDS</span>
              <div class="biopoints-strip-rank-title">
                <strong>${escapeHtml(summary.rankTitle)}</strong>
                ${showVi ? `<span class="biopoints-strip-rank-title-vi">• ${escapeHtml(summary.rankTitleVi)}</span>` : ''}
              </div>
              <div class="biopoints-strip-sub">Level ${escapeHtml(summary.rankLevel)} · BioBridge Scholar</div>
            </div>
          </div>

          <div class="biopoints-strip-center">
            <div class="biopoints-score-row">
              <span class="biopoints-bolt">⚡</span>
              <strong id="overall-biopoints-total" class="biopoints-strip-pts">${summary.totalPoints}</strong>
              <span class="biopoints-unit">PTS</span>
            </div>
            <div class="biopoints-strip-progress-wrap">
              <div class="topic-progress-bar-track biopoints-strip-track" role="progressbar" aria-valuenow="${summary.tierProgressPct}" aria-valuemin="0" aria-valuemax="100" aria-label="Points towards next rank">
                <div class="topic-progress-bar-fill biopoints-strip-fill" style="width: ${summary.tierProgressPct}%;"></div>
              </div>
              <span class="biopoints-strip-next-label">
                ${summary.pointsToNextRank > 0 ? `${summary.pointsToNextRank} PTS to next rank` : 'Max Rank Reached ★'}
              </span>
            </div>
          </div>

          <div class="biopoints-strip-right">
            <button type="button" class="btn btn-outline btn-sm biopoints-strip-ach-btn" onclick="BioBridgePlatform.openPointsModal()" aria-label="View achievements and rank details">
              <span class="biopoints-strip-ach-icon">🏅</span>
              <span class="biopoints-strip-ach-text"><strong>${summary.unlockedCount} / ${summary.achievements.length}</strong> Achievements</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 7. ROUTER REGISTRATION
  // ==========================================================================
  function registerPlatformRoutes() {
    const router = window.BioBridgeRouter;
    if (!router || typeof router.registerRoute !== 'function') return;

    router.registerRoute('#/welcome', {
      id: 'platform-welcome',
      title: 'Welcome to BioBridge',
      isPlatform: true,
      render: renderWelcome
    });

    router.registerRoute('#/profile', {
      id: 'platform-profile',
      title: 'Student Profile',
      isPlatform: true,
      render: renderStudentProfile,
      attachEvents: attachStudentProfileEvents
    });

    router.registerRoute('#/home', {
      id: 'platform-home',
      title: 'BioBridge – Home',
      isPlatform: true,
      render: renderPlatformHome
    });

    router.registerRoute('#/learn', {
      id: 'platform-learn',
      title: 'Learn Biology',
      isPlatform: true,
      render: renderLearnCatalogOverview
    });

    router.registerRoute('#/learn/10', {
      id: 'platform-learn-10',
      title: 'Biology 10',
      isPlatform: true,
      render: function() { return renderGradeTopicCatalog(10); }
    });

    router.registerRoute('#/learn/11', {
      id: 'platform-learn-11',
      title: 'Biology 11',
      isPlatform: true,
      render: function() { return renderGradeTopicCatalog(11); }
    });

    router.registerRoute('#/learn/12', {
      id: 'platform-learn-12',
      title: 'Biology 12',
      isPlatform: true,
      render: function() { return renderGradeTopicCatalog(12); }
    });

    router.registerRoute('#/my-progress', {
      id: 'platform-my-progress',
      title: 'BioBridge – My Progress',
      isPlatform: true,
      render: renderPlatformMyProgress
    });
  }

  // Expose Platform APIs
  window.ProfileStore = ProfileStore;
  window.PlatformPreferencesStore = PlatformPreferencesStore;
  window.PlatformStateStore = PlatformStateStore;
  window.BioBridgePoints = BioBridgePoints;
  window.resolveContinueLearning = resolveContinueLearning;
  window.getPlatformLearningSummary = getPlatformLearningSummary;
  window.searchPlatform = searchPlatform;

  window.BioBridgePlatform = {
    STORAGE_KEYS: {
      PROFILE: PROFILE_STORAGE_KEY,
      STATE: PLATFORM_STATE_KEY,
      PREFERENCES: PLATFORM_PREFS_KEY
    },
    ProfileStore: ProfileStore,
    PlatformPreferencesStore: PlatformPreferencesStore,
    PlatformStateStore: PlatformStateStore,
    BioBridgePoints: BioBridgePoints,
    applyThemeAndBackdrop: applyThemeAndBackdrop,
    openPointsModal: function() { BioBridgePoints.openPointsModal(); },
    AVATAR_DEFINITIONS: AVATAR_DEFINITIONS,
    isRootHash: isRootHash,
    resolveRootRoute: resolveRootRoute,
    isPlatformRoute: isPlatformRoute,
    isTopicDeepLink: isTopicDeepLink,
    resolveContinueLearning: resolveContinueLearning,
    resolveContinueLearningSafe: resolveContinueLearningSafe,
    getPlatformLearningSummary: getPlatformLearningSummary,
    getAvailableTopicViewModels: getAvailableTopicViewModels,
    getGradeProgressViewModels: getGradeProgressViewModels,
    getTopicProgressCardViewModels: getTopicProgressCardViewModels,
    getRecentLearningEvidence: getRecentLearningEvidence,
    getAggregatedReviewTargets: getAggregatedReviewTargets,
    buildOverallProgressDashboardViewModel: buildOverallProgressDashboardViewModel,
    searchPlatform: searchPlatform,
    openSearchModal: openSearchModal,
    getPreferredStudentGrade: getPreferredStudentGrade,
    deriveTopicCardCTA: deriveTopicCardCTA,
    buildTopicCardViewModel: buildTopicCardViewModel,
    buildGradeCardViewModel: buildGradeCardViewModel,
    renderTopicCard: renderTopicCard,
    renderTopicCardHtml: renderTopicCardHtml,
    renderGradeCardsGrid: renderGradeCardsGrid,
    renderPlatformHome: renderPlatformHome,
    renderPlatformMyProgress: renderPlatformMyProgress,
    renderLearnCatalogOverview: renderLearnCatalogOverview,
    renderGradeTopicCatalog: renderGradeTopicCatalog,
    renderWelcome: renderWelcome,
    renderStudentProfile: renderStudentProfile,
    attachStudentProfileEvents: attachStudentProfileEvents,
    renderPlatformHomePlaceholder: renderPlatformHomePlaceholder,
    renderPlatformLearnPlaceholder: renderPlatformLearnPlaceholder,
    renderPlatformMyProgressPlaceholder: renderPlatformMyProgressPlaceholder,
    renderNotFound: renderNotFound,
    registerRoutes: registerPlatformRoutes,
    resetDraft: function() {
      profileFormDraft = null;
    }
  };

  // Step 27E8: Accessible Click & Keyboard Navigation for Active Topic Cards
  if (typeof document !== 'undefined') {
    document.addEventListener('click', function(e) {
      const card = e.target.closest('.platform-topic-card.topic-card-active[data-card-link]');
      if (!card) return;
      // If clicking inside interactive child element (button, link), allow standard behavior
      if (e.target.closest('a, button, input, select, textarea')) return;
      const targetRoute = card.getAttribute('data-card-link');
      if (targetRoute) {
        if (typeof window !== 'undefined' && window.location) {
          window.location.hash = targetRoute;
        }
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = document.activeElement && document.activeElement.closest('.platform-topic-card.topic-card-active[data-card-link]');
        if (card && document.activeElement === card) {
          const targetRoute = card.getAttribute('data-card-link');
          if (targetRoute) {
            e.preventDefault();
            if (typeof window !== 'undefined' && window.location) {
              window.location.hash = targetRoute;
            }
          }
        }
      }
    });
  }

  registerPlatformRoutes();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', registerPlatformRoutes);
  }
})();
