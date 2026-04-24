import './index.css';

// Tipes and Interfaces
export type DocTipe = "ATS CV" | "Visual Resume" | "Web Portfolio";
export type DocStatus = "Selesai" | "Draf" | "Dipublikasikan";

export interface RecentDocument {
  id: string;
  title: string;
  type: DocTipe;
  status: DocStatus;
  date: string;
}

export interface UserDashboardData {
  name: string;
  role: string;
  profileImageUrl: string;
  portfolioViews: number;
  recentDocs: RecentDocument[];
}

// Mock Data
const mockDashboardData: UserDashboardData = {
  name: "Budi Santoso",
  role: "Mahasiswa CS & Pengembang Web",
  profileImageUrl: "https://picsum.photos/seed/budi/400/400",
  portfolioViews: 1248,
  recentDocs: [
    { id: "DOC-8012", title: "Insinyur Perangkat Lunak - TechCorp", type: "ATS CV", status: "Selesai", date: "2 hours ago" },
    { id: "DOC-8004", title: "Portofolio Frontend Kreatif", type: "Visual Resume", status: "Draf", date: "1 day ago" },
    { id: "DOC-7992", title: "Halaman Bio budi.link", type: "Web Portfolio", status: "Dipublikasikan", date: "Apr 15, 2026" },
  ]
};

// DOM Logic
document.addEventListener("DOMContentLoaded", () => {
  // Populate nav/mock data
  populateDashboard(mockDashboardData);

  // Router logic
  const viewLanding = document.getElementById("view-landing");
  const appWrapper = document.getElementById("app-wrapper");
  const btnLaunchApp = document.getElementById("btn-launch-app");
  const btnLaunchAppNav = document.getElementById("btn-launch-app-nav");

  const viewDashboard = document.getElementById("view-dashboard");
  const viewProfile = document.getElementById("view-profile");
  
  const viewCreateCv = document.getElementById("view-create-cv");
  const viewDesignResume = document.getElementById("view-design-resume");
  const viewBuildPortfolio = document.getElementById("view-build-portfolio");
  const viewCvResult = document.getElementById("view-cv-result");
  const viewResumeResult = document.getElementById("view-resume-result");
  const viewPortfolioResult = document.getElementById("view-portfolio-result");
  
  const btnNavProfile = document.getElementById("btn-nav-profile");
  const btnBackFromProfile = document.getElementById("btn-back-from-profile");
  const btnLogout = document.getElementById("btn-logout");

  const btnCreateCv = document.getElementById("btn-create-cv");
  const btnDesignResume = document.getElementById("btn-design-resume");
  const btnBuildPortfolio = document.getElementById("btn-build-portfolio");
  const btnGenerateCv = document.getElementById("btn-generate-cv");
  const btnGenerateResume = document.getElementById("btn-generate-resume");
  const btnGeneratePortfolio = document.getElementById("btn-generate-portfolio");

  const btnBackDashboard = document.getElementById("btn-back-dashboard");
  const btnBackDashboardResume = document.getElementById("btn-back-dashboard-resume");
  const btnBackDashboardPortfolio = document.getElementById("btn-back-dashboard-portfolio");
  const btnBackToUbahCv = document.getElementById("btn-back-to-edit-cv");
  const btnBackToUbahResume = document.getElementById("btn-back-to-edit-resume");
  const btnBackToUbahPortfolio = document.getElementById("btn-back-to-edit-portfolio");

  // Input Mode Toggles (ATS CV)
  const tabCvManual = document.getElementById("tab-cv-manual");
  const tabCvAi = document.getElementById("tab-cv-ai");
  const containerCvManual = document.getElementById("container-cv-manual");
  const containerCvAi = document.getElementById("container-cv-ai");

  // Input Mode Toggles (Resume)
  const tabResumeManual = document.getElementById("tab-resume-manual");
  const tabResumeAi = document.getElementById("tab-resume-ai");
  const containerResumeManual = document.getElementById("container-resume-manual");
  const containerResumeAi = document.getElementById("container-resume-ai");

  // Input Mode Toggles (Portfolio)
  const tabPortfolioManual = document.getElementById("tab-portfolio-manual");
  const tabPortfolioAi = document.getElementById("tab-portfolio-ai");
  const containerPortfolioManual = document.getElementById("container-portfolio-manual");
  const containerPortfolioAi = document.getElementById("container-portfolio-ai");

  function populateDashboard(data: UserDashboardData) {
    const elName = document.getElementById("nav-user-name");
    const elRole = document.getElementById("nav-user-role");
    const elImg = document.getElementById("nav-profile-img") as HTMLImageElement;
    
    // Also populate the Profile View
    const pfName = document.getElementById("profile-page-name");
    const pfRole = document.getElementById("profile-page-role");
    const pfImg = document.getElementById("profile-page-img") as HTMLImageElement;

    if (elName) elName.textContent = data.name;
    if (elRole) elRole.textContent = data.role;
    if (elImg) elImg.src = data.profileImageUrl;
    
    if (pfName) pfName.textContent = data.name;
    if (pfRole) pfRole.textContent = data.role;
    if (pfImg) pfImg.src = data.profileImageUrl;

    const viewsEl = document.getElementById("lbl-portfolio-views");
    if (viewsEl) viewsEl.textContent = data.portfolioViews.toString();

    const tbody = document.getElementById("recent-docs-tbody");
    if (tbody) {
      tbody.innerHTML = "";
      data.recentDocs.forEach(doc => {
        let badgeColor = "bg-slate-700 text-slate-300";
        if (doc.status === "Selesai") badgeColor = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
        if (doc.status === "Dipublikasikan") badgeColor = "bg-blue-500/10 text-blue-400 border border-blue-500/20";
        if (doc.status === "Draf") badgeColor = "bg-amber-500/10 text-amber-400 border border-amber-500/20";

        const tr = document.createElement("tr");
        tr.className = "border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors";
        tr.innerHTML = `
          <td class="py-4 px-4">
            <p class="font-medium text-slate-200">${doc.title}</p>
            <p class="text-xs text-slate-500 mt-0.5">${doc.id}</p>
          </td>
          <td class="py-4 px-4">
            <span class="text-sm text-slate-400 font-medium">${doc.type}</span>
          </td>
          <td class="py-4 px-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor}">
              ${doc.status}
            </span>
          </td>
          <td class="py-4 px-4 text-sm text-slate-400">${doc.date}</td>
          <td class="py-4 px-4 text-right">
            <button class="text-slate-400 hover:text-blue-400 transition-colors">Ubah</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  }

  function hideAllViews() {
    [viewDashboard, viewCreateCv, viewDesignResume, viewBuildPortfolio, viewCvResult, viewResumeResult, viewPortfolioResult, viewProfile].forEach(view => {
      if (view) {
        view.classList.add("hidden");
        view.classList.remove("block");
      }
    });
  }

  function showView(view: HTMLElement | null) {
    if (view) {
      view.classList.remove("hidden");
      view.classList.add("block");
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  const loginModal = document.getElementById("login-modal");
  const loginModalContent = document.getElementById("login-modal-content");
  const btnCloseLogin = document.getElementById("btn-close-login");
  const loginForm = document.getElementById("login-form");
  const btnSubmitLogin = document.getElementById("btn-submit-login");

  const registerModal = document.getElementById("register-modal");
  const registerModalContent = document.getElementById("register-modal-content");
  const btnCloseRegister = document.getElementById("btn-close-register");
  const registerForm = document.getElementById("register-form");
  const btnSubmitRegister = document.getElementById("btn-submit-register");

  const linkToRegister = document.getElementById("link-to-register");
  const linkToLogin = document.getElementById("link-to-login");
  const openLoginModal = () => {
    if (loginModal) {
      loginModal.classList.remove("hidden");
      // Trigger reflow
      void loginModal.offsetWidth;
      loginModal.classList.remove("opacity-0");
      if (loginModalContent) {
        loginModalContent.classList.remove("scale-95");
        loginModalContent.classList.add("scale-100");
      }
    }
  };

  const closeLoginModal = () => {
    if (loginModal) {
      loginModal.classList.add("opacity-0");
      if (loginModalContent) {
        loginModalContent.classList.remove("scale-100");
        loginModalContent.classList.add("scale-95");
      }
      setTimeout(() => {
        loginModal.classList.add("hidden");
      }, 300);
    }
  };

  const openRegisterModal = () => {
    if (registerModal) {
      registerModal.classList.remove("hidden");
      void registerModal.offsetWidth;
      registerModal.classList.remove("opacity-0");
      if (registerModalContent) {
        registerModalContent.classList.remove("scale-95");
        registerModalContent.classList.add("scale-100");
      }
    }
  };

  const closeRegisterModal = () => {
    if (registerModal) {
      registerModal.classList.add("opacity-0");
      if (registerModalContent) {
        registerModalContent.classList.remove("scale-100");
        registerModalContent.classList.add("scale-95");
      }
      setTimeout(() => {
        registerModal.classList.add("hidden");
      }, 300);
    }
  };

  const handleLaunchApp = () => {
    openLoginModal();
  };

  if (btnLaunchApp) {
    btnLaunchApp.addEventListener("click", handleLaunchApp);
  }
  if (btnLaunchAppNav) {
    btnLaunchAppNav.addEventListener("click", handleLaunchApp);
  }
  if (btnCloseLogin) {
    btnCloseLogin.addEventListener("click", closeLoginModal);
  }
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (btnSubmitLogin) {
        const originalText = btnSubmitLogin.innerHTML;
        btnSubmitLogin.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Memproses...`;
        
        setTimeout(() => {
          closeLoginModal();
          btnSubmitLogin.innerHTML = originalText;
          
          if (viewLanding) {
              viewLanding.classList.add("hidden");
              viewLanding.classList.remove("block", "flex");
          }
          if (appWrapper) {
              appWrapper.classList.remove("hidden");
              appWrapper.classList.add("flex");
          }
          showView(viewDashboard);
        }, 1000);
      }
    });
  }

  if (linkToRegister) {
    linkToRegister.addEventListener("click", (e) => {
      e.preventDefault();
      closeLoginModal();
      setTimeout(openRegisterModal, 300);
    });
  }

  if (linkToLogin) {
    linkToLogin.addEventListener("click", (e) => {
      e.preventDefault();
      closeRegisterModal();
      setTimeout(openLoginModal, 300);
    });
  }

  if (btnCloseRegister) {
    btnCloseRegister.addEventListener("click", closeRegisterModal);
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (btnSubmitRegister) {
        const originalText = btnSubmitRegister.innerHTML;
        btnSubmitRegister.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Memproses...`;
        
        setTimeout(() => {
          closeRegisterModal();
          btnSubmitRegister.innerHTML = originalText;
          
          if (viewLanding) {
              viewLanding.classList.add("hidden");
              viewLanding.classList.remove("block", "flex");
          }
          if (appWrapper) {
              appWrapper.classList.remove("hidden");
              appWrapper.classList.add("flex");
          }
          showView(viewDashboard);
        }, 1000);
      }
    });
  }
  
  if (btnNavProfile) {
     btnNavProfile.addEventListener("click", () => {
        hideAllViews();
        showView(viewProfile);
     });
  }
  
  if (btnBackFromProfile) {
     btnBackFromProfile.addEventListener("click", () => {
        hideAllViews();
        showView(viewDashboard);
     });
  }

  if (btnLogout) {
     btnLogout.addEventListener("click", () => {
        // Hide app wrapper, show landing page
        if (appWrapper) {
           appWrapper.classList.add("hidden");
           appWrapper.classList.remove("flex");
        }
        if (viewLanding) {
           viewLanding.classList.add("flex");
           viewLanding.classList.remove("hidden", "block");
        }
        // Also reset internal view to dashboard for next login
        hideAllViews();
        showView(viewDashboard);
     });
  }

  if (btnCreateCv) {
    btnCreateCv.addEventListener("click", () => {
      hideAllViews();
      showView(viewCreateCv);
    });
  }

  if (btnDesignResume) {
    btnDesignResume.addEventListener("click", () => {
      hideAllViews();
      showView(viewDesignResume);
    });
  }

  if (btnBuildPortfolio) {
    btnBuildPortfolio.addEventListener("click", () => {
      hideAllViews();
      showView(viewBuildPortfolio);
    });
  }

  if (btnGenerateCv) {
    btnGenerateCv.addEventListener("click", () => {
      // Setup a small timeout to "mock" AI generation time
      const originalText = btnGenerateCv.innerHTML;
      btnGenerateCv.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Menghasilkan...`;
      setTimeout(() => {
        hideAllViews();
        showView(viewCvResult);
        // Reset button state
        btnGenerateCv.innerHTML = originalText;
      }, 1000);
    });
  }

  if (btnGenerateResume) {
    btnGenerateResume.addEventListener("click", () => {
      // Setup a small timeout to "mock" AI generation time
      const originalText = btnGenerateResume.innerHTML;
      btnGenerateResume.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Mengkompilasi Desain...`;
      setTimeout(() => {
        hideAllViews();
        showView(viewResumeResult);
        // Reset button state
        btnGenerateResume.innerHTML = originalText;
      }, 1200);
    });
  }

  if (btnGeneratePortfolio) {
    btnGeneratePortfolio.addEventListener("click", () => {
      // Setup a small timeout to "mock" AI generation time
      const originalText = btnGeneratePortfolio.innerHTML;
      btnGeneratePortfolio.innerHTML = `<svg class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Menyebarkan...`;
      setTimeout(() => {
        hideAllViews();
        showView(viewPortfolioResult);
        // Reset button state
        btnGeneratePortfolio.innerHTML = originalText;
      }, 1500);
    });
  }

  if (btnBackDashboard) {
    btnBackDashboard.addEventListener("click", () => {
      hideAllViews();
      showView(viewDashboard);
    });
  }

  if (btnBackDashboardResume) {
    btnBackDashboardResume.addEventListener("click", () => {
      hideAllViews();
      showView(viewDashboard);
    });
  }

  if (btnBackDashboardPortfolio) {
    btnBackDashboardPortfolio.addEventListener("click", () => {
      hideAllViews();
      showView(viewDashboard);
    });
  }

  if (btnBackToUbahCv) {
    btnBackToUbahCv.addEventListener("click", () => {
      hideAllViews();
      showView(viewCreateCv);
    });
  }
  
  if (btnBackToUbahResume) {
    btnBackToUbahResume.addEventListener("click", () => {
      hideAllViews();
      showView(viewDesignResume);
    });
  }

  if (btnBackToUbahPortfolio) {
    btnBackToUbahPortfolio.addEventListener("click", () => {
      hideAllViews();
      showView(viewBuildPortfolio);
    });
  }

  // --- AI CV Polish UI Logic ---
  const aiUbahPopover = document.getElementById("ai-edit-popover");
  const btnCancelAi = document.getElementById("btn-cancel-ai");
  const cvDocumentContainer = document.getElementById("cv-document-container");
  const resumeDocumentContainer = document.getElementById("resume-document-container");
  const portfolioDocumentContainer = document.getElementById("portfolio-document-container");
  
  if (aiUbahPopover && btnCancelAi) {
    let activeSection: HTMLElement | null = null;
    let activeContainer: HTMLElement | null = null;

    const setupAiButtons = (container: HTMLElement | null) => {
        if (!container) return;
        const aiButtons = container.querySelectorAll(".btn-ask-ai");
        aiButtons.forEach(btn => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            
            // Find the parent section that this button belongs to
            const section = (e.target as HTMLElement).closest("section, header, div.custom-resume-section") as HTMLElement;
            if (!section) return;

            // Position the Popover relative to the document container
            const containerRect = container.getBoundingClientRect();
            const sectionRect = section.getBoundingClientRect();

            // Calculate position (centered over the section horizontally, just below the button vertically)
            let top = sectionRect.top - containerRect.top + 30; // 30px offset from top of section
            let left = (sectionRect.width / 2) - 160; // 160 is half of popover width (w-80 = 320px)

            // Adjust horizontal position if it's on the left sidebar
            if (section.classList.contains("md:w-1/3")) {
              left = sectionRect.left - containerRect.left + 20; 
            }

            // Adjust horizontal position if it's in the mobile viewport
            if (container === portfolioDocumentContainer) {
              left = (containerRect.width / 2) - 160;
            }

            aiUbahPopover.style.top = `${top}px`;
            aiUbahPopover.style.left = `${left}px`;
            
            // Move popover into the correct container
            if (activeContainer !== container) {
                container.appendChild(aiUbahPopover);
                activeContainer = container;
            }

            // Remove active state from previous
            if (activeSection) {
                activeSection.classList.remove("ring-2", "ring-indigo-400", "bg-indigo-50/10", "bg-white/10", "ring-cyan-500", "bg-cyan-900/40");
            }
            
            // Add active state to current
            activeSection = section;
            
            // If it's a dark background (sidebar), use slightly different highlight
            if (section.classList.contains("bg-indigo-900")) {
               activeSection.classList.add("ring-2", "ring-indigo-400", "bg-white/10");
            } else if (container === portfolioDocumentContainer) {
               activeSection.classList.add("ring-2", "ring-cyan-500", "bg-cyan-900/40");
            } else {
               activeSection.classList.add("ring-2", "ring-indigo-400", "bg-indigo-50/10");
            }
            
            // Show popover
            aiUbahPopover.classList.remove("hidden");
            
            // Focus the input
            const input = document.getElementById("ai-edit-prompt") as HTMLTextAreaElement;
            if (input) input.focus();
          });
        });
    };

    setupAiButtons(cvDocumentContainer);
    setupAiButtons(resumeDocumentContainer);
    setupAiButtons(portfolioDocumentContainer);

    btnCancelAi.addEventListener("click", () => {
      aiUbahPopover.classList.add("hidden");
      if (activeSection) {
          activeSection.classList.remove("ring-2", "ring-indigo-400", "bg-indigo-50/10", "bg-white/10", "ring-cyan-500", "bg-cyan-900/40");
          activeSection = null;
      }
    });

  }

  // --- Portfolio Responsive View Toggles Logic ---
  const btnViewMobile = document.getElementById("btn-view-mobile");
  const btnViewDesktop = document.getElementById("btn-view-desktop");

  if (btnViewMobile && btnViewDesktop && portfolioDocumentContainer) {
    const bentoGrid = document.getElementById("portfolio-bento-grid");
    
    // Switch to Mobile
    btnViewMobile.addEventListener("click", () => {
      // Button states
      btnViewMobile.className = "p-2 rounded-lg bg-slate-700 text-white shadow transition-colors";
      btnViewDesktop.className = "p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors";

      // Container styles (enable mobile constraints)
      portfolioDocumentContainer.className = "max-w-[400px] mx-auto min-h-[80vh] relative shadow-2xl rounded-[3rem] border-[8px] border-slate-800 overflow-hidden transition-all duration-500 ease-in-out";
      
      // Grid updates
      if (bentoGrid) {
         bentoGrid.className = "grid grid-cols-2 gap-4 pt-4 transition-all duration-500";
      }
    });

    // Switch to Desktop
    btnViewDesktop.addEventListener("click", () => {
      // Button states
      btnViewDesktop.className = "p-2 rounded-lg bg-slate-700 text-white shadow transition-colors";
      btnViewMobile.className = "p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors";

      // Container styles (enable wide constraints)
      portfolioDocumentContainer.className = "max-w-5xl w-full mx-auto min-h-[70vh] relative shadow-2xl rounded-2xl border border-slate-700 overflow-hidden transition-all duration-500 ease-in-out";

      // Grid updates (show more columns on desktop)
      if (bentoGrid) {
         bentoGrid.className = "grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 transition-all duration-500";
      }
    });
  }

  // Input Mode Toggles Logic (CV)
  if (tabCvManual && tabCvAi && containerCvManual && containerCvAi) {
    tabCvManual.addEventListener("click", () => {
      containerCvManual.classList.remove("hidden");
      containerCvManual.classList.add("block");
      containerCvAi.classList.add("hidden");
      containerCvAi.classList.remove("block");
      tabCvManual.className = "flex-1 py-2.5 rounded-xl bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-white text-sm font-semibold transition-all";
      tabCvAi.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
    });
    tabCvAi.addEventListener("click", () => {
      containerCvAi.classList.remove("hidden");
      containerCvAi.classList.add("block");
      containerCvManual.classList.add("hidden");
      containerCvManual.classList.remove("block");
      tabCvAi.className = "flex-1 py-2.5 rounded-xl bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
      tabCvManual.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all";
    });
  }

  // Input Mode Toggles Logic (Resume)
  if (tabResumeManual && tabResumeAi && containerResumeManual && containerResumeAi) {
    tabResumeManual.addEventListener("click", () => {
      containerResumeManual.classList.remove("hidden");
      containerResumeManual.classList.add("block");
      containerResumeAi.classList.add("hidden");
      containerResumeAi.classList.remove("block");
      tabResumeManual.className = "flex-1 py-2.5 rounded-xl bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)] text-white text-sm font-semibold transition-all";
      tabResumeAi.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
    });
    tabResumeAi.addEventListener("click", () => {
      containerResumeAi.classList.remove("hidden");
      containerResumeAi.classList.add("block");
      containerResumeManual.classList.add("hidden");
      containerResumeManual.classList.remove("block");
      tabResumeAi.className = "flex-1 py-2.5 rounded-xl bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
      tabResumeManual.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all";
    });
  }

  // Input Mode Toggles Logic (Portfolio)
  if (tabPortfolioManual && tabPortfolioAi && containerPortfolioManual && containerPortfolioAi) {
    tabPortfolioManual.addEventListener("click", () => {
      containerPortfolioManual.classList.remove("hidden");
      containerPortfolioManual.classList.add("block");
      containerPortfolioAi.classList.add("hidden");
      containerPortfolioAi.classList.remove("block");
      tabPortfolioManual.className = "flex-1 py-2.5 rounded-xl bg-cyan-600 shadow-[0_0_15px_rgba(8,145,178,0.4)] text-white text-sm font-semibold transition-all";
      tabPortfolioAi.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
    });
    tabPortfolioAi.addEventListener("click", () => {
      containerPortfolioAi.classList.remove("hidden");
      containerPortfolioAi.classList.add("block");
      containerPortfolioManual.classList.add("hidden");
      containerPortfolioManual.classList.remove("block");
      tabPortfolioAi.className = "flex-1 py-2.5 rounded-xl bg-cyan-600 shadow-[0_0_15px_rgba(8,145,178,0.4)] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group";
      tabPortfolioManual.className = "flex-1 py-2.5 rounded-xl text-slate-400 hover:text-white text-sm font-semibold transition-all";
    });
  }

  // --- Document-Level AI Chat Logic ---
  const globalChatWidgets = document.querySelectorAll('.js-global-chat');
  globalChatWidgets.forEach(widget => {
    const input = widget.querySelector('.js-chat-input') as HTMLInputElement;
    const sendBtn = widget.querySelector('.js-chat-send') as HTMLButtonElement;
    const messagesContainer = widget.querySelector('.js-chat-messages') as HTMLDivElement;
    const quickAksi = widget.querySelectorAll('.js-chat-messages button');

    if (!input || !sendBtn || !messagesContainer) return;

    // Helper to add user message
    const addUserMessage = (text: string) => {
      // Create user message container
      const msgDiv = document.createElement('div');
      msgDiv.className = 'flex items-start gap-4 justify-end mt-4 animate-[fadeIn_0.3s_ease_forwards]';
      
      const contentDiv = document.createElement('div');
      contentDiv.className = 'bg-slate-700/50 border border-slate-600/30 p-4 rounded-2xl rounded-tr-none text-sm text-slate-200 shadow-sm leading-relaxed max-w-2xl';
      contentDiv.textContent = text;

      const avatarDiv = document.createElement('div');
      avatarDiv.className = 'w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center shrink-0 text-white font-bold text-xs';
      avatarDiv.textContent = 'YOU';

      msgDiv.appendChild(contentDiv);
      msgDiv.appendChild(avatarDiv);
      messagesContainer.appendChild(msgDiv);
    };

    // Helper to add AI response
    const addAiResponse = () => {
      // Mock typing indicator / loading
      const loadingDiv = document.createElement('div');
      loadingDiv.className = 'flex items-start gap-4 mt-4 animate-[fadeIn_0.3s_ease_forwards]';
      
      const themeColorClass = widget.innerHTML.includes('Portfolio') ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]';
      const bubbleClass = widget.innerHTML.includes('Portfolio') ? 'bg-cyan-950/50 border-cyan-500/20' : 'bg-indigo-950/50 border-indigo-500/20';
      
      loadingDiv.innerHTML = `
         <div class="w-8 h-8 rounded-full ${themeColorClass} flex items-center justify-center shrink-0">
           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
         </div>
         <div class="${bubbleClass} border p-4 rounded-2xl rounded-tl-none text-sm text-slate-200 shadow-sm leading-relaxed flex items-center gap-2">
           <div class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></div>
           <div class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay: 0.1s"></div>
           <div class="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style="animation-delay: 0.2s"></div>
         </div>
      `;
      messagesContainer.appendChild(loadingDiv);

      // Simulate network request processing
      setTimeout(() => {
        loadingDiv.remove();
        
        const responseDiv = document.createElement('div');
        responseDiv.className = 'flex items-start gap-4 mt-4 animate-[fadeIn_0.3s_ease_forwards]';
        responseDiv.innerHTML = `
           <div class="w-8 h-8 rounded-full ${themeColorClass} flex items-center justify-center shrink-0">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
           </div>
           <div class="${bubbleClass} border p-4 rounded-2xl rounded-tl-none text-sm text-emerald-400 font-semibold shadow-sm leading-relaxed max-w-2xl flex items-center gap-2">
             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             Proses Selesai! Saya telah memperbarui seluruh dokumen untuk Anda.
           </div>
        `;
        messagesContainer.appendChild(responseDiv);
      }, 1500);
    };

    const handleSend = () => {
      const text = input.value.trim();
      if (!text) return;
      
      addUserMessage(text);
      input.value = '';
      addAiResponse();
    };

    sendBtn.addEventListener('click', handleSend);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
      }
    });

    quickAksi.forEach(btn => {
      btn.addEventListener('click', () => {
        addUserMessage(btn.textContent || '');
        addAiResponse();
      });
    });

    // --- Capture / Annotate Mode Logic ---
    const captureBtn = widget.querySelector('.js-capture-btn') as HTMLButtonElement;
    const attachmentsDiv = widget.querySelector('.js-chat-attachments') as HTMLDivElement;
    
    if (captureBtn && attachmentsDiv) {
      let isAnnotating = false;
      let boxSize = 150; // Initial size
      let mouseX = 0;
      let mouseY = 0;
      
      const isPortfolio = widget.innerHTML.includes('Portfolio');
      const themeColor = isPortfolio ? 'cyan' : 'indigo';
      
      let annotateHighlighter = document.getElementById('annotate-highlighter');
      if (!annotateHighlighter) {
         annotateHighlighter = document.createElement('div');
         annotateHighlighter.id = 'annotate-highlighter';
         document.body.appendChild(annotateHighlighter);
      }
      
      const docContainer = widget.parentElement?.querySelector('[id$="-document-container"]') as HTMLElement;

      const stopAnnotating = () => {
         isAnnotating = false;
         captureBtn.classList.remove(`bg-${themeColor}-600`, 'text-white', 'ring-2', `ring-${themeColor}-500`);
         captureBtn.classList.add('bg-slate-800', 'text-slate-300');
         document.body.classList.remove('cursor-none');
         
         if (annotateHighlighter) {
             annotateHighlighter.classList.add('hidden');
         }
         
         document.removeEventListener('mousemove', handleMouseMove, true);
         document.removeEventListener('wheel', handleWheel, { capture: true });
         document.removeEventListener('click', handleCaptureClick, true);

         if(docContainer) {
            docContainer.classList.remove('pointer-events-none');
            docContainer.style.userSelect = '';
         }
      };

      const updateBoxPosition = () => {
         if (!annotateHighlighter || !isAnnotating) return;
         
         annotateHighlighter.style.width = `${boxSize}px`;
         annotateHighlighter.style.height = `${boxSize}px`;
         annotateHighlighter.style.left = `${mouseX - boxSize / 2}px`;
         annotateHighlighter.style.top = `${mouseY - boxSize / 2}px`;
      };

      const handleMouseMove = (e: MouseEvent) => {
         if (!isAnnotating) return;
         mouseX = e.clientX;
         mouseY = e.clientY;
         updateBoxPosition();
      };

      const handleWheel = (e: WheelEvent) => {
         if (!isAnnotating) return;
         e.preventDefault(); // Prevent page scrolling
         
         // Scroll up (negative delta) means zoom in / larger box
         // Scroll down (positive delta) means zoom out / smaller box
         const delta = e.deltaY > 0 ? -15 : 15;
         
         boxSize = Math.max(40, Math.min(600, boxSize + delta));
         updateBoxPosition();
      };

      const handleCaptureClick = (e: MouseEvent) => {
         if (!isAnnotating) return;
         // Prevent capture if clicking on the chat UI explicitly
         if (widget.contains(e.target as Node)) {
            return;
         }
         
         e.preventDefault();
         e.stopPropagation();

         // Create attachment pill
         const attachment = document.createElement('div');
         attachment.className = `inline-flex items-center gap-1.5 px-3 py-1 bg-${themeColor}-900/50 border border-${themeColor}-500/30 text-${themeColor}-300 text-xs font-medium rounded-lg animate-[fadeIn_0.2s_ease_forwards]`;
         attachment.innerHTML = `
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10V5a2 2 0 012-2h5m4 0h5a2 2 0 012 2v5m0 4v5a2 2 0 01-2 2h-5m-4 0H5a2 2 0 01-2-2v-5M8 8h8v8H8z"></path></svg>
            Selected Area [${boxSize}x${boxSize}]
            <button type="button" class="hover:text-white ml-2 shrink-0 hover:bg-${themeColor}-800 rounded-full p-0.5 transition-colors"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
         `;
         
         attachment.querySelector('button')?.addEventListener('click', (ev) => {
            ev.preventDefault();
            attachment.remove();
            if (attachmentsDiv.children.length === 0) {
                attachmentsDiv.classList.add('hidden');
            }
         });

         attachmentsDiv.classList.remove('hidden');
         attachmentsDiv.appendChild(attachment);
         
         input.focus();
         input.placeholder = "Apa yang harus saya ubah di area ini?";
         stopAnnotating();
      };

      captureBtn.addEventListener('click', () => {
         isAnnotating = !isAnnotating;
         if (isAnnotating) {
            captureBtn.classList.add(`bg-${themeColor}-600`, 'text-white', 'ring-2', `ring-${themeColor}-500`);
            captureBtn.classList.remove('bg-slate-800', 'text-slate-300');
            document.body.classList.add('cursor-none'); // Hide the standard cursor
            
            // Set initial style for highlighter box
            if (annotateHighlighter) {
               annotateHighlighter.className = `fixed border-[3px] border-${themeColor}-500 bg-${themeColor}-500/10 z-[100] transition-none pointer-events-none shadow-[0_0_15px_rgba(var(--tw-colors-${themeColor}-500),0.4)] backdrop-blur-[2px] rounded-lg`;
               // Center on window roughly before first mouse move
               mouseX = window.innerWidth / 2;
               mouseY = window.innerHeight / 2;
               updateBoxPosition();
               annotateHighlighter.classList.remove('hidden');
            }

            document.addEventListener('mousemove', handleMouseMove, true);
            document.addEventListener('wheel', handleWheel, { capture: true, passive: false });
            document.addEventListener('click', handleCaptureClick, true);
            
            if(docContainer) {
               docContainer.style.userSelect = 'none';
               docContainer.classList.add('pointer-events-none');
            }
         } else {
            stopAnnotating();
         }
      });
    }
  });

});
