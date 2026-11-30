// BioBridge - Client-side Hash Router
// Source of truth: docs/02_SCREENS_AND_ROUTES.md, docs/12_BUILD_PHASE_1.md, docs/13_BUILD_PHASE_2.md

(function() {
  let currentActiveRouteHash = null;

  const ROUTES = {
    '#/dna-replication': {
      id: 'landing',
      title: 'Topic Landing',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderLanding) {
          return window.BioBridgeViews.renderLanding();
        }
        return '<div>Loading Topic Landing...</div>';
      }
    },
    '#/dna-replication/dashboard': {
      id: 'dashboard',
      title: 'Student Dashboard',
      screenNum: '02',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderDashboard) {
          return window.BioBridgeViews.renderDashboard();
        }
        return '<div>Loading Student Dashboard...</div>';
      }
    },
    '#/dna-replication/journey': {
      id: 'journey',
      title: 'Learning Journey',
      screenNum: '03',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderJourney) {
          return window.BioBridgeViews.renderJourney();
        }
        return '<div>Loading Learning Journey...</div>';
      }
    },
    '#/dna-replication/discover': {
      id: 'discover',
      title: 'Discover / Pre-check',
      screenNum: '04',
      stage: 'Stage 1',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderDiscover) {
          return window.BioBridgeViews.renderDiscover();
        }
        return '<div>Loading Discover...</div>';
      }
    },
    '#/dna-replication/biolexicon': {
      id: 'biolexicon',
      title: 'BioLexicon',
      screenNum: '05',
      stage: 'Stage 2',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderBiolexicon) {
          return window.BioBridgeViews.renderBiolexicon();
        }
        return '<div>Loading BioLexicon...</div>';
      }
    },
    '#/dna-replication/unzip-copy': {
      id: 'unzip-copy',
      title: 'Unzip & Copy',
      screenNum: '06',
      stage: 'Stage 3',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderUnzipCopy) {
          return window.BioBridgeViews.renderUnzipCopy();
        }
        return '<div>Loading Unzip & Copy...</div>';
      }
    },
    '#/dna-replication/two-strands': {
      id: 'two-strands',
      title: 'Two Strands — Two Strategies',
      screenNum: '07',
      stage: 'Stage 4',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderTwoStrands) {
          return window.BioBridgeViews.renderTwoStrands();
        }
        return '<div>Loading Two Strands — Two Strategies...</div>';
      }
    },
    '#/dna-replication/visual-lab': {
      id: 'visual-lab',
      title: 'Visual Lab',
      screenNum: '08',
      stage: 'Stage 5',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderVisualLab) {
          return window.BioBridgeViews.renderVisualLab();
        }
        return '<div>Loading Visual Lab...</div>';
      }
    },
    '#/dna-replication/practice': {
      id: 'practice',
      title: 'Practice & Games Hub',
      screenNum: '09',
      stage: 'Stage 6',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderPracticeHub) {
          const raw = getRawHash();
          let act = undefined;
          if (raw.indexOf('activity=mistake-review') !== -1 || raw.indexOf('activity=mistakeReview') !== -1) {
            act = 'mistakeReview';
          }
          return window.BioBridgeViews.renderPracticeHub(act);
        }
        return '<div>Loading Practice & Games Hub...</div>';
      }
    },
    '#/dna-replication/practice-result': {
      id: 'practice-result',
      title: 'Practice Results',
      screenNum: '10',
      stage: 'Stage 6',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderPracticeResult) {
          return window.BioBridgeViews.renderPracticeResult();
        }
        return '<div>Loading Practice Results...</div>';
      }
    },
    '#/dna-replication/explain': {
      id: 'explain',
      title: 'Explain Your Understanding',
      screenNum: '11',
      stage: 'Stage 7',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderExplain) {
          return window.BioBridgeViews.renderExplain();
        }
        return '<div>Loading Explain...</div>';
      }
    },
    '#/dna-replication/check-reflect': {
      id: 'check-reflect',
      title: 'Check & Reflect',
      screenNum: '12',
      stage: 'Stage 8',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderCheckReflect) {
          return window.BioBridgeViews.renderCheckReflect();
        }
        return '<div>Loading Check & Reflect...</div>';
      }
    },
    '#/my-progress/dna-replication': {
      id: 'my-progress',
      title: 'My Progress',
      screenNum: '13',
      render: function() {
        if (window.BioBridgeViews && window.BioBridgeViews.renderMyProgress) {
          return window.BioBridgeViews.renderMyProgress();
        }
        return '<div>Loading My Progress...</div>';
      }
    }
  };

  function resolveRootRoute() {
    if (window.BioBridgePlatform && typeof window.BioBridgePlatform.resolveRootRoute === 'function') {
      return window.BioBridgePlatform.resolveRootRoute();
    }
    if (window.ProfileStore && typeof window.ProfileStore.exists === 'function') {
      return window.ProfileStore.exists() ? '#/home' : '#/welcome';
    }
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('biobridge-user-profile') : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && typeof parsed.displayName === 'string' && parsed.displayName.trim()) {
          return ROUTES['#/home'] ? '#/home' : '#/dna-replication';
        }
      }
    } catch (e) {}
    return ROUTES['#/welcome'] ? '#/welcome' : '#/dna-replication';
  }

  function getRawHash() {
    let hash = window.location.hash || '';
    if (hash === '#' || hash === '' || hash === '#/') {
      hash = resolveRootRoute();
    }
    return hash;
  }

  function getHashPath() {
    const raw = getRawHash();
    const qIdx = raw.indexOf('?');
    return qIdx !== -1 ? raw.substring(0, qIdx) : raw;
  }

  function hasReviewQuery() {
    const raw = getRawHash();
    const qIdx = raw.indexOf('?');
    if (qIdx === -1) return false;
    const query = raw.substring(qIdx + 1);
    return /(?:^|&)review=1(?:&|$)/.test(query);
  }

  function renderPlaceholder(routeInfo) {
    const completed = (window.BioBridgeState && window.BioBridgeState.getState().completedStages) || [];
    let returnRoute = '#/dna-replication/discover';
    let returnLabel = '← Return to Discover';
    if (completed.indexOf('checkReflect') !== -1) {
      returnRoute = '#/dna-replication/check-reflect';
      returnLabel = '← Return to Check & Reflect';
    } else if (completed.indexOf('explain') !== -1) {
      returnRoute = '#/dna-replication/explain';
      returnLabel = '← Return to Explain';
    } else if (completed.indexOf('practiceGames') !== -1) {
      returnRoute = '#/dna-replication/practice-result';
      returnLabel = '← Return to Practice Results';
    } else if (completed.indexOf('visualLab') !== -1) {
      returnRoute = '#/dna-replication/visual-lab';
      returnLabel = '← Return to Visual Lab';
    } else if (completed.indexOf('twoStrands') !== -1) {
      returnRoute = '#/dna-replication/two-strands';
      returnLabel = '← Return to Two Strands';
    } else if (completed.indexOf('unzipCopy') !== -1) {
      returnRoute = '#/dna-replication/unzip-copy';
      returnLabel = '← Return to Unzip & Copy';
    } else if (completed.indexOf('biolexicon') !== -1) {
      returnRoute = '#/dna-replication/biolexicon';
      returnLabel = '← Return to BioLexicon';
    }

    return `
      <div class="page-container">
        <div class="placeholder-card card">
          <div class="placeholder-badge">Screen ${routeInfo.screenNum || ''} ${routeInfo.stage ? '• ' + routeInfo.stage : ''}</div>
          <h2 class="placeholder-title">${routeInfo.title}</h2>
          <p class="placeholder-desc">${routeInfo.placeholder}</p>
          <div class="placeholder-actions">
            <a href="${returnRoute}" class="btn btn-primary">
              ${returnLabel}
            </a>
            <a href="#/dna-replication/dashboard" class="btn btn-secondary">
              Dashboard
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function registerRoute(path, routeDef) {
    if (path && routeDef) {
      ROUTES[path] = routeDef;
    }
  }

  function resolveTopicRoute(hash) {
    const raw = hash || getHashPath();
    if (!raw || typeof raw !== 'string') return null;
    const clean = raw.split('?')[0];

    const reg = window.BioBridgeTopicRegistry;
    if (!reg || typeof reg.resolveTopicFromRoute !== 'function') return null;

    const topicId = reg.resolveTopicFromRoute(clean);
    if (!topicId) return null;

    const pkg = reg.get(topicId);
    if (!pkg) return null;

    let routeKey = null;
    if (pkg.routes && typeof pkg.routes === 'object') {
      for (const [key, rVal] of Object.entries(pkg.routes)) {
        if (rVal === clean) {
          routeKey = key;
          break;
        }
      }
    }

    let stage = null;
    if (pkg.stages && Array.isArray(pkg.stages)) {
      stage = pkg.stages.find(s => s.route === clean) || null;
    }

    return {
      topicId: topicId,
      routeKey: routeKey,
      stageId: stage ? stage.id : (routeKey || null),
      stage: stage,
      package: pkg
    };
  }

  function handleRoute(options) {
    const actualHash = window.location.hash || '';
    if (actualHash === '' || actualHash === '#' || actualHash === '#/') {
      const rootTarget = resolveRootRoute();
      if (actualHash !== rootTarget) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', rootTarget);
        } else {
          window.location.hash = rootTarget;
        }
      }
    }

    const hash = getHashPath();
    const rawHash = getRawHash();
    const container = document.getElementById('main-content');

    // Dynamic page title per docs/27B §28, docs/27C §45 & docs/27D §51
    if (typeof document !== 'undefined') {
      if (hash.indexOf('#/dna-replication') === 0 || hash === '#/my-progress/dna-replication') {
        document.title = 'BioBridge – DNA Replication';
      } else if (hash.indexOf('#/gene-structure-genome') === 0 || hash === '#/my-progress/gene-structure-genome') {
        document.title = 'BioBridge – Gene Structure & Genome';
      } else if (hash.indexOf('#/gene-expression') === 0 || hash === '#/my-progress/gene-expression') {
        document.title = 'BioBridge – Gene Expression';
      } else if (hash === '#/home') {
        document.title = 'BioBridge – Home';
      } else if (hash === '#/learn') {
        document.title = 'BioBridge – Learn Biology';
      } else if (hash === '#/learn/10') {
        document.title = 'BioBridge – Biology 10';
      } else if (hash === '#/learn/11') {
        document.title = 'BioBridge – Biology 11';
      } else if (hash === '#/learn/12') {
        document.title = 'BioBridge – Biology 12';
      } else if (hash === '#/my-progress') {
        document.title = 'BioBridge – My Progress';
      } else {
        document.title = 'BioBridge – Biology Learning Platform';
      }
    }

    if (!ROUTES[hash]) {
      const topicRouteDesc = resolveTopicRoute(hash);
      if (topicRouteDesc && topicRouteDesc.package) {
        const prefix = (topicRouteDesc.package.compatibility && (topicRouteDesc.package.compatibility.routePrefix || topicRouteDesc.package.compatibility.legacyRoutePrefix)) || ('#/' + topicRouteDesc.topicId);
        window.location.hash = prefix;
        return;
      }
      // Safe Not Found view (docs/27B §31): no silent fallback to DNA Replication
      if (container) {
        if (window.BioBridgePlatform && typeof window.BioBridgePlatform.renderNotFound === 'function') {
          container.innerHTML = window.BioBridgePlatform.renderNotFound(hash);
        } else {
          container.innerHTML = `
            <div class="page-container">
              <div class="card" style="padding: 32px; text-align: center;">
                <h2>Page not found</h2>
                <p>The requested route could not be found.</p>
                <a href="#/home" class="btn btn-primary">Return Home</a>
              </div>
            </div>
          `;
        }
      }
      if (window.BioBridgeViews && typeof window.BioBridgeViews.renderHeader === 'function') {
        window.BioBridgeViews.renderHeader();
      }
      updateHeaderNav(hash);
      return;
    }

    const routeInfo = ROUTES[hash];
    if (!container) return;

    // Scroll to top ONLY on actual route change (docs/27E70 Section 10)
    const optionsObj = options || {};
    const preserveScroll = !!optionsObj.preserveScroll;
    const currentScrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
    const currentScrollY = (typeof window !== 'undefined') ? window.scrollY : 0;
    const isRouteChange = (currentActiveRouteHash !== hash);
    currentActiveRouteHash = hash;

    if (isRouteChange && !preserveScroll) {
      window.scrollTo(0, 0);
    } else {
      if (typeof window !== 'undefined') {
        window.scrollTo(currentScrollX, currentScrollY);
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(function() {
            window.scrollTo(currentScrollX, currentScrollY);
          });
        }
      }
    }

    const isPlatformRoute = !!(
      routeInfo.isPlatform ||
      (window.BioBridgePlatform && typeof window.BioBridgePlatform.isPlatformRoute === 'function' && window.BioBridgePlatform.isPlatformRoute(hash))
    );

    if (isPlatformRoute) {
      // Read-only platform navigation (docs/27D §34–§36): do not mutate topic or platform state on Home/Catalog render
    } else {
      // Target stage resolution via Topic Route Descriptor or Stage Config (docs/26C §16-§19)
      const topicRouteDesc = resolveTopicRoute(hash);
      const currentTid = (topicRouteDesc && topicRouteDesc.topicId) || (hash.indexOf('gene-expression') !== -1 ? 'gene-expression' : 'dna-replication');
      const isLegacyStateManaged = (currentTid === 'dna-replication' || currentTid === 'gene-expression');
      // Synchronize BioBridgeState activeTopicId for all topics so activeTid resolution remains strictly accurate
      if (window.BioBridgeState && typeof window.BioBridgeState.setActiveTopicId === 'function') {
        window.BioBridgeState.setActiveTopicId(currentTid);
      }
      if (window.PlatformStateStore && typeof window.PlatformStateStore.recordRoute === 'function') {
        window.PlatformStateStore.recordRoute(hash, currentTid);
      }

      const stageFromConfig = (topicRouteDesc && topicRouteDesc.stage)
        ? topicRouteDesc.stage
        : ((window.BIOBRIDGE_DATA && typeof window.BIOBRIDGE_DATA.getStageByRoute === 'function')
            ? window.BIOBRIDGE_DATA.getStageByRoute(hash)
            : null);

      const ROUTE_TO_STAGE = {
        '#/dna-replication/discover': 'discover',
        '#/dna-replication/biolexicon': 'biolexicon',
        '#/dna-replication/unzip-copy': 'unzipCopy',
        '#/dna-replication/two-strands': 'twoStrands',
        '#/dna-replication/visual-lab': 'visualLab',
        '#/dna-replication/practice': 'practiceGames',
        '#/dna-replication/practice-result': 'practiceGames',
        '#/dna-replication/explain': 'explain',
        '#/dna-replication/check-reflect': 'checkReflect'
      };

      const targetStage = stageFromConfig ? stageFromConfig.id : ROUTE_TO_STAGE[hash];
      const state = (currentTid && currentTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter)
        ? (window.BioBridgeTopicStateAdapter.load(currentTid) || {})
        : (window.BioBridgeState ? window.BioBridgeState.getState() : {});
      const resume = state.resumeStage || (window.BioBridgeState && window.BioBridgeState.getResumeStage ? window.BioBridgeState.getResumeStage(currentTid) : 'discover');

      // Stage locking guard adhering to docs/17C_JOURNEY_REVIEW_NAVIGATION.md & docs/17E_REVIEW_MODE_GLOBAL_FIX.md
      // Practice & Games (Stage 6) is ALWAYS accessible for self-directed learning and formative practice
      if (currentTid === 'dna-replication' && targetStage && targetStage !== 'practiceGames' && hash.indexOf('/practice') === -1 && window.BioBridgeComponents && window.BioBridgeComponents.canNavigateToStage) {
        if (!window.BioBridgeComponents.canNavigateToStage(targetStage, state)) {
          // Locked stage: prevent navigation, bounce back to resume stage or dashboard
          const resumeRoute = window.BioBridgeComponents.getStageRoute
            ? window.BioBridgeComponents.getStageRoute(resume)
            : (currentTid === 'gene-expression' ? '#/gene-expression/dashboard' : '#/dna-replication/dashboard');
          window.location.hash = resumeRoute;
          return;
        }
      }

      // Clean review query param if targetStage is resumeStage (Section 7 & 8)
      if (targetStage && targetStage === resume && hasReviewQuery()) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', hash);
        } else {
          window.location.hash = hash;
          return;
        }
      }

      // Keep currentStage synchronized with actual route (Review Mode: completed stages do NOT become CURRENT)
      if (isLegacyStateManaged && window.BioBridgeState) {
        const state = window.BioBridgeState.getState();
        if (hash === '#/dna-replication/biolexicon') {
          if (state.completedStages && state.completedStages.indexOf('biolexicon') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else {
            window.BioBridgeState.setCurrentStage('biolexicon');
          }
        } else if (hash === '#/dna-replication/discover') {
          if (state.completedStages && state.completedStages.indexOf('discover') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else {
            window.BioBridgeState.setCurrentStage('discover');
          }
        } else if (hash === '#/dna-replication/unzip-copy') {
          if (state.completedStages && state.completedStages.indexOf('unzipCopy') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterUnzipCopyStage) {
            window.BioBridgeState.enterUnzipCopyStage();
          } else {
            window.BioBridgeState.setCurrentStage('unzipCopy');
          }
        } else if (hash === '#/dna-replication/two-strands') {
          if (state.completedStages && state.completedStages.indexOf('twoStrands') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterTwoStrandsStage) {
            window.BioBridgeState.enterTwoStrandsStage();
          } else {
            window.BioBridgeState.setCurrentStage('twoStrands');
          }
        } else if (hash === '#/dna-replication/visual-lab') {
          if (state.completedStages && state.completedStages.indexOf('visualLab') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterVisualLabStage) {
            window.BioBridgeState.enterVisualLabStage();
          } else {
            window.BioBridgeState.setCurrentStage('visualLab');
          }
        } else if (hash === '#/dna-replication/practice') {
          if (state.completedStages && state.completedStages.indexOf('practiceGames') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterPracticeStage) {
            window.BioBridgeState.enterPracticeStage();
          } else {
            window.BioBridgeState.setCurrentStage('practiceGames');
          }
        } else if (hash === '#/dna-replication/practice-result') {
          if (state.completedStages && state.completedStages.indexOf('practiceGames') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else {
            window.BioBridgeState.setCurrentStage('practiceGames');
          }
        } else if (hash === '#/dna-replication/explain') {
          if (state.completedStages && state.completedStages.indexOf('explain') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterExplainStage) {
            window.BioBridgeState.enterExplainStage();
          } else {
            window.BioBridgeState.setCurrentStage('explain');
          }
        } else if (hash === '#/dna-replication/check-reflect') {
          if (state.completedStages && state.completedStages.indexOf('checkReflect') !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else if (window.BioBridgeState && window.BioBridgeState.enterCheckReflectStage) {
            window.BioBridgeState.enterCheckReflectStage();
          } else {
            window.BioBridgeState.setCurrentStage('checkReflect');
          }
        } else if (targetStage) {
          if (state.completedStages && state.completedStages.indexOf(targetStage) !== -1) {
            window.BioBridgeState.setCurrentStage(null);
          } else {
            window.BioBridgeState.setCurrentStage(targetStage);
          }
        } else {
          if (!state.completedStages || state.completedStages.length === 0) {
            window.BioBridgeState.setCurrentStage('discover');
          } else {
            window.BioBridgeState.setCurrentStage(null);
          }
        }
      }
    }

    if (routeInfo.render) {
      container.innerHTML = routeInfo.render();
      if (typeof routeInfo.attachEvents === 'function') {
        routeInfo.attachEvents();
      } else if (window.BioBridgeViews && window.BioBridgeViews.attachEvents) {
        window.BioBridgeViews.attachEvents(routeInfo.id);
      }
    } else {
      container.innerHTML = renderPlaceholder(routeInfo);
    }

    if (window.BioBridgeViews && typeof window.BioBridgeViews.renderHeader === 'function') {
      window.BioBridgeViews.renderHeader();
    }

    // Update active nav items in header
    updateHeaderNav(hash);
  }

  function updateHeaderNav(hash) {
    const navLinks = document.querySelectorAll('.nav-link, .bottom-nav-item, .drawer-nav-item[data-nav]');
    const cleanHash = (hash || '').split('?')[0];
    const isPlatformRoute = !!(
      (window.BioBridgePlatform && typeof window.BioBridgePlatform.isPlatformRoute === 'function' && window.BioBridgePlatform.isPlatformRoute(cleanHash)) ||
      cleanHash === '#/welcome' || cleanHash === '#/profile' || cleanHash === '#/home' || cleanHash.indexOf('#/learn') === 0 || cleanHash === '#/my-progress'
    );
    const isHome = isPlatformRoute
      ? (cleanHash === '#/home' || cleanHash === '#/welcome')
      : (cleanHash === '#/dna-replication' || cleanHash === '#/gene-expression' || cleanHash === '#' || cleanHash === '#/' || !cleanHash);
    const isProgress = cleanHash.indexOf('/my-progress') !== -1;
    const isLearn = isPlatformRoute
      ? (cleanHash.indexOf('#/learn') === 0)
      : (!isHome && !isProgress && (cleanHash.indexOf('/dna-replication') !== -1 || cleanHash.indexOf('/gene-expression') !== -1 || cleanHash.indexOf('/gene-structure-genome') !== -1));

    navLinks.forEach(link => {
      const navTarget = link.getAttribute('data-nav');
      let isActive = false;

      if (navTarget === 'home' && isHome) {
        isActive = true;
      } else if (navTarget === 'learn' && isLearn) {
        isActive = true;
      } else if (navTarget === 'progress' && isProgress) {
        isActive = true;
      }

      if (isActive) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.BioBridgeRouter = {
    init: function() {
      window.addEventListener('hashchange', handleRoute);
      handleRoute();
    },
    navigate: function(hash) {
      window.location.hash = hash;
    },
    resolveRootRoute: resolveRootRoute,
    getCurrentHash: getRawHash,
    getHashPath: getHashPath,
    hasReviewQuery: hasReviewQuery,
    handleRoute: handleRoute,
    renderCurrentRoute: function(options) {
      return handleRoute(Object.assign({ preserveScroll: true }, options || {}));
    },
    updateHeaderNav: updateHeaderNav,
    registerRoute: registerRoute,
    routes: ROUTES,
    getRoute: function(path) { return ROUTES[path] || null; },
    listRoutes: function() { return Object.keys(ROUTES); },

    // Topic awareness helpers (docs/25E_TOPIC_PACKAGE_REGISTRY.md & docs/26C §16)
    resolveTopicRoute: resolveTopicRoute,
    getRawHash: getRawHash,
    getCurrentTopicId: function() {
      const routeTid = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId(getRawHash())) || null;
      if (routeTid) return routeTid;
      if (window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function') {
        return window.BioBridgeState.getActiveTopicId();
      }
      return null;
    },
    getCurrentTopic: function() {
      const tid = this.getCurrentTopicId();
      return (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(tid)) || null;
    }
  };
})();
