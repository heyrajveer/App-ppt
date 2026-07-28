/* ==========================================================================
   BANKING PENSIONER PLATFORM - SLIDE CONTENT RENDERER (WHITE, BLUE & GREEN THEME)
   ========================================================================== */

window.SLIDE_RENDERERS = {
  
  // SLIDE 1: PREMIUM COVER
  slide1: function() {
    const data = window.PENSION_MOCK_DATA.bankInfo;
    return `
      <div style="height: 100%; display: flex; flex-direction: column; justify-content: space-between; position: relative; z-index: 2; background: #FFFFFF; color: #0B2545;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #0B2545, #059669); border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(11, 37, 69, 0.25); border: 2px solid #10B981;">
              <i data-lucide="shield-check" style="width: 28px; height: 28px; color: #FFF;"></i>
            </div>
            <div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 800; color: #0B2545;">${data.name}</div>
              <div style="font-size: 0.8rem; color: #059669; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">${data.department}</div>
            </div>
          </div>
          <span class="badge badge-success" style="padding: 8px 16px; font-size: 0.85rem;">
            <i data-lucide="lock" style="width: 15px; height: 15px;"></i> 256-Bit Banking Grade Security
          </span>
        </div>

        <div style="margin: 30px 0; text-align: center; max-width: 920px; margin-left: auto; margin-right: auto;">
          <div style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 20px; background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: 30px; color: #047857; font-size: 0.85rem; font-weight: 700; margin-bottom: 20px;">
            <i data-lucide="sparkles" style="width: 16px; height: 16px; color: #059669;"></i> INSTITUTIONAL DIGITAL TRANSFORMATION CONCEPT
          </div>
          
          <h1 style="font-family: 'Outfit', sans-serif; font-size: 3.4rem; font-weight: 800; line-height: 1.15; color: #0B2545; margin-bottom: 16px; letter-spacing: -0.02em;">
            Digital Pensioner Services Platform
          </h1>
          
          <p style="font-size: 1.25rem; color: #475569; font-weight: 500; line-height: 1.5; margin-bottom: 32px; max-width: 780px; margin-left: auto; margin-right: auto;">
            Empowering Pensioners. Simplifying Services. Connecting Administration.
          </p>

          <div style="display: flex; gap: 16px; justify-content: center;">
            <button class="btn-emerald" onclick="window.APP.nextSlide()" style="font-size: 1rem; padding: 14px 28px;">
              Explore Ecosystem Concept <i data-lucide="arrow-right" style="width: 18px; height: 18px;"></i>
            </button>
            <button class="btn-primary" onclick="window.APP.toggleSandboxView()" style="font-size: 1rem; padding: 14px 28px;">
              <i data-lucide="play-circle" style="width: 18px; height: 18px;"></i> Launch Live Interactive Sandbox
            </button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div class="glass-card" style="display: flex; align-items: center; gap: 20px; border-left: 5px solid #059669; background: #F8FAFC; color: #0B2545;">
            <div style="width: 56px; height: 56px; background: #D1FAE5; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #059669;">
              <i data-lucide="smartphone" style="width: 28px; height: 28px;"></i>
            </div>
            <div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.15rem; font-weight: 800; color: #0B2545;">1. Pensioner Mobile Application</div>
              <div style="font-size: 0.88rem; color: #475569; margin-top: 4px; line-height: 1.4;">Senior-accessible UI, OTP verification, digital PPO slips, Jeevan Pramaan submission & grievance desk.</div>
            </div>
          </div>

          <div class="glass-card" style="display: flex; align-items: center; gap: 20px; border-left: 5px solid #1E3A8A; background: #F8FAFC; color: #0B2545;">
            <div style="width: 56px; height: 56px; background: #DBEAFE; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #1E3A8A;">
              <i data-lucide="layout-dashboard" style="width: 28px; height: 28px;"></i>
            </div>
            <div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.15rem; font-weight: 800; color: #0B2545;">2. Admin Web Portal</div>
              <div style="font-size: 0.88rem; color: #475569; margin-top: 4px; line-height: 1.4;">Institutional management, bulk Excel data upload & validation engine, user verification queue & audit analytics.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // SLIDE 2: THE DIGITAL ECOSYSTEM
  slide2: function() {
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="git-merge" style="width: 14px;"></i> SLIDE 02 / ECOSYSTEM ARCHITECTURE</div>
            <div class="slide-title-main">The Connected Digital Pension Ecosystem</div>
            <div class="slide-subtitle-main">Unified real-time data sync between Senior Pensioners, Central Banking Systems, and Admin Portal</div>
          </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; position: relative;">
          
          <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; position: relative; z-index: 2;">
            
            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #0284C7; background: #F8FAFC;">
              <div style="width: 48px; height: 48px; background: #E0F2FE; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #0284C7;">
                <i data-lucide="user-check" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #0284C7; font-weight: 800;">STEP 01</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Pensioner</div>
              <div style="font-size: 0.75rem; color: #64748B;">Senior Citizen User accessing services</div>
            </div>

            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #059669; background: #ECFDF5;">
              <div style="width: 48px; height: 48px; background: #D1FAE5; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #059669;">
                <i data-lucide="smartphone" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #047857; font-weight: 800;">STEP 02</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Mobile App</div>
              <div style="font-size: 0.75rem; color: #64748B;">Senior-Friendly iOS & Android App</div>
            </div>

            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #D97706; background: #FEF3C7;">
              <div style="width: 48px; height: 48px; background: #FDE68A; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #B45309;">
                <i data-lucide="file-badge-2" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #B45309; font-weight: 800;">STEP 03</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Digital Services</div>
              <div style="font-size: 0.75rem; color: #64748B;">Life Certificate & Grievance Engine</div>
            </div>

            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #1E3A8A; background: #EFF6FF;">
              <div style="width: 48px; height: 48px; background: #DBEAFE; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #1E3A8A;">
                <i data-lucide="server" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #1E3A8A; font-weight: 800;">STEP 04</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Banking Platform</div>
              <div style="font-size: 0.75rem; color: #64748B;">Core Banking & CPPC Gateway</div>
            </div>

            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #7C3AED; background: #F3E8FF;">
              <div style="width: 48px; height: 48px; background: #E9D5FF; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #7C3AED;">
                <i data-lucide="monitor" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #7C3AED; font-weight: 800;">STEP 05</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Admin Portal</div>
              <div style="font-size: 0.75rem; color: #64748B;">Bank Nodal Officers & Audit Desk</div>
            </div>

            <div class="glass-card" style="text-align: center; padding: 22px 14px; border-top: 4px solid #059669; background: #ECFDF5;">
              <div style="width: 48px; height: 48px; background: #A7F3D0; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #047857;">
                <i data-lucide="building-2" style="width: 24px; height: 24px;"></i>
              </div>
              <div style="font-size: 0.75rem; color: #047857; font-weight: 800;">STEP 06</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1rem; font-weight: 800; color: #0B2545; margin: 4px 0;">Department Admin</div>
              <div style="font-size: 0.75rem; color: #64748B;">HR, Audit & Treasury Ops</div>
            </div>

          </div>

          <div style="margin-top: 32px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div style="background: #F8FAFC; padding: 20px; border-radius: 12px; border: 1.5px solid #CBD5E1;">
              <div style="display: flex; align-items: center; gap: 10px; color: #059669; font-weight: 800; margin-bottom: 8px;">
                <i data-lucide="shield-check" style="width: 20px;"></i> Bi-directional Encryption
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">End-to-end SSL/TLS data pipelines ensuring compliance with Reserve Bank and National Pension security standards.</div>
            </div>
            
            <div style="background: #F8FAFC; padding: 20px; border-radius: 12px; border: 1.5px solid #CBD5E1;">
              <div style="display: flex; align-items: center; gap: 10px; color: #1E3A8A; font-weight: 800; margin-bottom: 8px;">
                <i data-lucide="refresh-cw" style="width: 20px;"></i> Real-Time Status Sync
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">When a pensioner submits Life Certificate or Grievances, the admin desk updates instantly.</div>
            </div>

            <div style="background: #F8FAFC; padding: 20px; border-radius: 12px; border: 1.5px solid #CBD5E1;">
              <div style="display: flex; align-items: center; gap: 10px; color: #D97706; font-weight: 800; margin-bottom: 8px;">
                <i data-lucide="database" style="width: 20px;"></i> Automated Data Upload
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">Admin officers can process 10,000+ monthly pension records with automated validation error detection.</div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 3: PENSIONER MOBILE APP OVERVIEW
  slide3: function() {
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="smartphone" style="width: 14px;"></i> SLIDE 03 / MOBILE APP INTERFACE</div>
            <div class="slide-title-main">Pensioner Mobile Application Overview</div>
            <div class="slide-subtitle-main">Senior-friendly forest emerald interface matching institutional banking standards</div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; background: #F1F5F9; padding: 6px 14px; border-radius: 20px; border: 1px solid #CBD5E1;">
            <span style="font-size: 0.78rem; color: #475569; font-weight: 700;">Senior Text Scale:</span>
            <button onclick="window.APP.setFontSize('normal')" class="btn-icon" style="width: 28px; height: 28px; font-weight: 700; background: #0B2545;">A</button>
            <button onclick="window.APP.setFontSize('large')" class="btn-icon" style="width: 28px; height: 28px; font-weight: 700; font-size: 1.1rem; background: #0B2545;">A+</button>
            <button onclick="window.APP.setFontSize('xlarge')" class="btn-icon" style="width: 28px; height: 28px; font-weight: 700; font-size: 1.3rem; background: #0B2545;">A++</button>
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 370px 1fr; gap: 36px; align-items: center;">
          
          <div class="phone-emulator">
            <div class="phone-notch">
              <div class="notch-camera"></div>
              <div class="notch-speaker"></div>
            </div>
            
            <div class="phone-screen" id="mobileScreenContainer">
              <!-- Rendered dynamically by interactiveFlows -->
            </div>

            <div class="phone-nav-bar">
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('jeevan')">
                <i data-lucide="award" style="width: 16px; height: 16px;"></i>
                <span>Life Certificate</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('grievances')">
                <i data-lucide="message-square" style="width: 16px; height: 16px;"></i>
                <span>Grievances</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('leadgen')">
                <i data-lucide="share-2" style="width: 16px; height: 16px;"></i>
                <span>Lead Gen</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('announcements')">
                <i data-lucide="bell" style="width: 16px; height: 16px;"></i>
                <span>Announcements</span>
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="glass-card" style="border-left: 4px solid #059669;">
              <div style="color: #059669; font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="message-square" style="width: 20px;"></i> Grievance Tracking
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">
                Track Open (1), In Progress (1), and Resolved (1) tickets with file attachments and SLA resolution updates.
              </div>
            </div>

            <div class="glass-card" style="border-left: 4px solid #D97706;">
              <div style="color: #D97706; font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="bell" style="width: 20px;"></i> Categorized Announcements
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">
                Filter notices by Urgent, Policy Update, and General with unread counters and urgent alert banners.
              </div>
            </div>

            <div class="glass-card" style="border-left: 4px solid #7C3AED;">
              <div style="color: #7C3AED; font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="share-2" style="width: 20px;"></i> Referral Lead Generation
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">
                Refer family & friends for Fixed Deposits or Home Loans and track referral reward conversions.
              </div>
            </div>

            <div class="glass-card" style="border-left: 4px solid #1E3A8A;">
              <div style="color: #1E3A8A; font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="award" style="width: 20px;"></i> Digital Life Certificate
              </div>
              <div style="font-size: 0.88rem; color: #334155; line-height: 1.5;">
                OTP-verified digital life certificate (Jeevan Pramaan) submission right from home without physical branch visits.
              </div>
            </div>

            <div style="grid-column: span 2; background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: 12px; padding: 18px; display: flex; align-items: center; justify-content: space-between;">
              <div>
                <div style="font-weight: 800; color: #0B2545;">Test App Screen Screenshots</div>
                <div style="font-size: 0.82rem; color: #047857;">Click to load screen inside emulator</div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="btn-emerald" style="padding: 6px 14px; font-size: 0.78rem;" onclick="window.FLOWS.renderMobileScreen('grievances')">Grievances</button>
                <button class="btn-emerald" style="padding: 6px 14px; font-size: 0.78rem;" onclick="window.FLOWS.renderMobileScreen('announcements')">Announcements</button>
                <button class="btn-emerald" style="padding: 6px 14px; font-size: 0.78rem;" onclick="window.FLOWS.renderMobileScreen('leadgen')">Lead Gen</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 4: USER REGISTRATION & LOGIN FLOW
  slide4: function() {
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="user-plus" style="width: 14px;"></i> SLIDE 04 / ONBOARDING JOURNEY</div>
            <div class="slide-title-main">Pensioner Onboarding & Login Flow</div>
            <div class="slide-subtitle-main">Fast, simple 2FA SMS OTP verification & CPPC Nodal Admin approval pipeline</div>
          </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 28px;">
          
          <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px;">
            <div class="glass-card" style="border-top: 4px solid #0284C7; background: #F8FAFC;">
              <div style="font-size: 0.75rem; color: #0284C7; font-weight: 800;">STEP 1</div>
              <div style="font-weight: 800; color: #0B2545; margin: 6px 0;">Mobile Number</div>
              <div style="font-size: 0.8rem; color: #64748B;">Enter registered mobile number linked with bank PPO account</div>
            </div>

            <div class="glass-card" style="border-top: 4px solid #059669; background: #ECFDF5;">
              <div style="font-size: 0.75rem; color: #059669; font-weight: 800;">STEP 2</div>
              <div style="font-weight: 800; color: #0B2545; margin: 6px 0;">OTP Verification</div>
              <div style="font-size: 0.8rem; color: #64748B;">Receive 4-digit SMS OTP (Simulate: Enter <b>4829</b>)</div>
            </div>

            <div class="glass-card" style="border-top: 4px solid #D97706; background: #FEF3C7;">
              <div style="font-size: 0.75rem; color: #D97706; font-weight: 800;">STEP 3</div>
              <div style="font-weight: 800; color: #0B2545; margin: 6px 0;">Employee & PPO</div>
              <div style="font-size: 0.8rem; color: #64748B;">Input Employee ID, DOB, and PPO details for verification</div>
            </div>

            <div class="glass-card" style="border-top: 4px solid #7C3AED; background: #F3E8FF;">
              <div style="font-size: 0.75rem; color: #7C3AED; font-weight: 800;">STEP 4</div>
              <div style="font-size: 0.9rem; font-weight: 800; color: #0B2545; margin: 6px 0;">Admin Approval</div>
              <div style="font-size: 0.8rem; color: #64748B;">CPPC Nodal Officer verifies PPO record and approves account</div>
            </div>

            <div class="glass-card" style="border-top: 4px solid #1E3A8A; background: #EFF6FF;">
              <div style="font-size: 0.75rem; color: #1E3A8A; font-weight: 800;">STEP 5</div>
              <div style="font-size: 0.9rem; font-weight: 800; color: #0B2545; margin: 6px 0;">Secure mPIN Login</div>
              <div style="font-size: 0.8rem; color: #64748B;">User logs in with secure mPIN and gains full app access</div>
            </div>
          </div>

          <div class="glass-card" style="background: #F8FAFC; border: 2px solid #CBD5E1; padding: 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: center;">
            <div>
              <div class="badge badge-info" style="margin-bottom: 10px;">INTERACTIVE DEMO SIMULATOR</div>
              <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.35rem; color: #0B2545; margin-bottom: 8px; font-weight: 800;">
                Experience Onboarding Simulator
              </h3>
              <p style="font-size: 0.88rem; color: #64748B; margin-bottom: 18px; line-height: 1.5;">
                Click below to simulate real-time SMS OTP generation, validation, and instantaneous dashboard access.
              </p>
              
              <div style="display: flex; gap: 12px;">
                <button class="btn-emerald" onclick="window.FLOWS.simulateOTPFlow()">
                  <i data-lucide="smartphone" style="width: 18px;"></i> Run OTP Verification Flow
                </button>
                <button class="btn-secondary" onclick="window.FLOWS.simulateAdminApproval()">
                  <i data-lucide="user-check" style="width: 18px;"></i> Simulate Admin Approval
                </button>
              </div>
            </div>

            <div id="otpSimulatorDisplay" style="background: #FFFFFF; border: 1.5px solid #CBD5E1; border-radius: 12px; padding: 20px; box-shadow: var(--shadow-sm);">
              <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E2E8F0; padding-bottom: 10px; margin-bottom: 12px;">
                <span style="font-size: 0.82rem; color: #64748B; font-weight: 700;">SIMULATOR STATUS</span>
                <span class="badge badge-success" id="otpStatusBadge">Ready to Test</span>
              </div>
              <div id="otpStepContent" style="font-size: 0.88rem; color: #334155; line-height: 1.6;">
                Click "Run OTP Verification Flow" to trigger simulated 2FA workflow...
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 5: PERSONALIZED PENSIONER DASHBOARD
  slide5: function() {
    const prof = window.PENSION_MOCK_DATA.pensionerProfile;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="layout" style="width: 14px;"></i> SLIDE 05 / PENSIONER DASHBOARD</div>
            <div class="slide-title-main">Personalized Pensioner Mobile Dashboard</div>
            <div class="slide-subtitle-main">Clear visual hierarchy highlighting key metrics, action shortcuts, and compliance notices</div>
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 360px 1fr; gap: 36px; align-items: center;">
          
          <div class="phone-emulator">
            <div class="phone-notch">
              <div class="notch-camera"></div>
              <div class="notch-speaker"></div>
            </div>
            
            <div class="phone-screen" id="slide5MobileContainer">
              <!-- Rendered by interactiveFlows -->
            </div>

            <div class="phone-nav-bar">
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('jeevan', 'slide5MobileContainer')">
                <i data-lucide="award" style="width: 16px; height: 16px;"></i>
                <span>Life Certificate</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('grievances', 'slide5MobileContainer')">
                <i data-lucide="message-square" style="width: 16px; height: 16px;"></i>
                <span>Grievances</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('leadgen', 'slide5MobileContainer')">
                <i data-lucide="share-2" style="width: 16px; height: 16px;"></i>
                <span>Lead Gen</span>
              </div>
              <div class="phone-nav-item" onclick="window.FLOWS.renderMobileScreen('announcements', 'slide5MobileContainer')">
                <i data-lucide="bell" style="width: 16px; height: 16px;"></i>
                <span>Announcements</span>
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="glass-card" style="border-left: 5px solid #059669; background: #ECFDF5;">
              <div style="font-size: 0.8rem; color: #047857; font-weight: 700;">PENSION ACCOUNT BALANCE</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 2.1rem; font-weight: 800; color: #059669; margin: 4px 0;">
                ₹ ${prof.monthlyPension.toLocaleString('en-IN')}
              </div>
              <div style="font-size: 0.8rem; color: #475569;">Credited on 30th June 2026 • Account ${prof.bankAccount}</div>
            </div>

            <div class="glass-card" style="border-left: 5px solid #D97706; background: #FEF3C7;">
              <div style="font-size: 0.8rem; color: #B45309; font-weight: 700;">LIFE CERTIFICATE STATUS</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; font-weight: 800; color: #0B2545; margin: 4px 0; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="check-circle" style="color: #059669;"></i> ${prof.jeevanPramaan.status}
              </div>
              <div style="font-size: 0.8rem; color: #475569;">Certificate Valid until ${prof.jeevanPramaan.validUntil}</div>
            </div>

            <div class="glass-card" style="grid-column: span 2; background: #FFFFFF;">
              <div style="font-weight: 800; color: #0B2545; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                <span>Quick Actions Shortcuts</span>
                <span style="font-size: 0.78rem; color: #059669; font-weight: 700;">Tap card to launch modal</span>
              </div>
              
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;">
                <button class="btn-secondary" onclick="window.FLOWS.openModal('pensionSlipModal')" style="flex-direction: column; padding: 14px 10px; font-size: 0.8rem;">
                  <i data-lucide="file-text" style="width: 22px; color: #1E3A8A;"></i> View Pension Slip
                </button>
                <button class="btn-secondary" onclick="window.FLOWS.openModal('idCardModal')" style="flex-direction: column; padding: 14px 10px; font-size: 0.8rem;">
                  <i data-lucide="credit-card" style="width: 22px; color: #D97706;"></i> Download ID Card
                </button>
                <button class="btn-secondary" onclick="window.FLOWS.renderMobileScreen('grievances', 'slide5MobileContainer')" style="flex-direction: column; padding: 14px 10px; font-size: 0.8rem;">
                  <i data-lucide="message-square" style="width: 22px; color: #2563EB;"></i> Grievances
                </button>
                <button class="btn-secondary" onclick="window.FLOWS.renderMobileScreen('leadgen', 'slide5MobileContainer')" style="flex-direction: column; padding: 14px 10px; font-size: 0.8rem;">
                  <i data-lucide="share-2" style="width: 22px; color: #7C3AED;"></i> Lead Referral
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 6: PENSION AND DOCUMENT SERVICES
  slide6: function() {
    const slips = window.PENSION_MOCK_DATA.pensionSlips;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="file-text" style="width: 14px;"></i> SLIDE 06 / DOCUMENT SERVICES</div>
            <div class="slide-title-main">Pension Information & Digital Document Vault</div>
            <div class="slide-subtitle-main">Instant access to PPO records, downloadable monthly slips, and tax statements</div>
          </div>
          <button class="btn-emerald" onclick="window.FLOWS.openModal('pensionSlipModal')">
            <i data-lucide="download" style="width: 16px;"></i> Download Latest June 2026 Slip
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div class="glass-card" style="display: flex; flex-direction: column;">
            <div style="font-weight: 800; color: #0B2545; font-size: 1.1rem; margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between;">
              <span>Monthly Disbursement History</span>
              <span class="badge badge-success">2026 Financial Year</span>
            </div>

            <div style="overflow-y: auto; flex: 1;">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Basic</th>
                    <th>DA</th>
                    <th>Net Credit</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${slips.map(s => `
                    <tr>
                      <td style="font-weight: 700; color: #0B2545;">${s.month}</td>
                      <td>₹ ${s.basic.toLocaleString('en-IN')}</td>
                      <td>₹ ${s.da.toLocaleString('en-IN')}</td>
                      <td style="color: #059669; font-weight: 800;">₹ ${s.netDisbursed.toLocaleString('en-IN')}</td>
                      <td>
                        <button onclick="window.FLOWS.openModal('pensionSlipModal')" style="background: none; border: none; color: #1E3A8A; cursor: pointer; display: flex; align-items: center; gap: 4px; font-size: 0.8rem; font-weight: 700;">
                          <i data-lucide="eye" style="width: 14px;"></i> View
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="glass-card" style="border-left: 5px solid #D97706; background: #FEF3C7;">
              <div style="font-size: 0.82rem; color: #B45309; font-weight: 800; text-transform: uppercase;">PPO RECORD DETAILS</div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 10px; font-size: 0.85rem;">
                <div><span style="color: #64748B;">PPO Number:</span> <br><b style="color: #0B2545;">PPO/SBI/2018/88921</b></div>
                <div><span style="color: #64748B;">Pension Category:</span> <br><b style="color: #0B2545;">Superannuation</b></div>
                <div><span style="color: #64748B;">Retirement Grade:</span> <br><b style="color: #0B2545;">Chief Manager (Grade V)</b></div>
                <div><span style="color: #64748B;">Nodal Bank Branch:</span> <br><b style="color: #0B2545;">Connaught Place CPPC</b></div>
              </div>
            </div>

            <div class="glass-card" style="flex: 1; display: flex; flex-direction: column; justify-content: space-between; background: #FFFFFF;">
              <div style="font-weight: 800; color: #0B2545; font-size: 1.1rem;">Digital Pensioner ID Card Preview</div>
              
              <div style="background: linear-gradient(135deg, #0B2545 0%, #1E3A8A 100%); border: 2px solid #059669; border-radius: 16px; padding: 20px; color: #FFF; box-shadow: var(--shadow-md); margin: 12px 0;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                  <div>
                    <div style="font-size: 0.7rem; color: #A7F3D0; font-weight: 800; letter-spacing: 0.08em;">APEX BANK PENSIONER CARD</div>
                    <div style="font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 800; margin-top: 4px;">Rajesh Kumar Sharma</div>
                    <div style="font-size: 0.75rem; color: #CBD5E1;">PPO: PPO/SBI/2018/88921</div>
                  </div>
                  <div style="width: 48px; height: 48px; background: rgba(255,255,255,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,0.3);">
                    <i data-lucide="user-check" style="width: 24px; color: #A7F3D0;"></i>
                  </div>
                </div>
              </div>

              <button class="btn-secondary" onclick="window.FLOWS.openModal('idCardModal')" style="width: 100%; justify-content: center;">
                <i data-lucide="credit-card" style="width: 16px;"></i> View Full Screen Printable ID Card
              </button>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 7: MEDICLAIM & POLICY SERVICES
  slide7: function() {
    const med = window.PENSION_MOCK_DATA.pensionerProfile.mediclaim;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="heart-pulse" style="width: 14px;"></i> SLIDE 07 / MEDICLAIM SERVICES</div>
            <div class="slide-title-main">Mediclaim & Health Insurance Portal</div>
            <div class="slide-subtitle-main">Comprehensive health policy coverage, cashless network hospital lookup, and claim guidelines</div>
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between; border-left: 5px solid #059669; background: #ECFDF5;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                  <span class="badge badge-success">${med.status} POLICY</span>
                  <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.5rem; color: #0B2545; margin-top: 8px; font-weight: 800;">
                    ${med.provider}
                  </h3>
                  <div style="font-size: 0.85rem; color: #475569;">Policy No: <b style="color: #0B2545;">${med.policyNumber}</b></div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 0.75rem; color: #047857; font-weight: 700;">SUM INSURED COVERAGE</div>
                  <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #059669;">
                    ${med.coverageAmount}
                  </div>
                </div>
              </div>

              <div style="margin-top: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; background: #FFFFFF; padding: 16px; border-radius: 12px; border: 1px solid #A7F3D0;">
                <div><span style="color: #64748B; font-size: 0.8rem;">Covered Dependants:</span> <br><b style="color: #0B2545;">2 (Self + Spouse)</b></div>
                <div><span style="color: #64748B; font-size: 0.8rem;">Validity Period:</span> <br><b style="color: #0B2545;">${med.validity}</b></div>
                <div><span style="color: #64748B; font-size: 0.8rem;">TPA Administrator:</span> <br><b style="color: #0B2545;">${med.tpaName}</b></div>
                <div><span style="color: #64748B; font-size: 0.8rem;">Cashless Hospitals:</span> <br><b style="color: #059669; font-weight: 800;">840+ Empanelled</b></div>
              </div>
            </div>
          </div>

          <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between; background: #FFFFFF;">
            <div>
              <div style="font-weight: 800; color: #0B2545; font-size: 1.1rem; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                <i data-lucide="shield-alert" style="color: #D97706;"></i> Digital Health Consent & Re-Authorization
              </div>
              <p style="font-size: 0.88rem; color: #475569; line-height: 1.5; margin-bottom: 18px;">
                Submit annual cashless consent form to maintain seamless coverage across empanelled hospitals without physical paperwork.
              </p>
            </div>

            <button class="btn-emerald" onclick="window.FLOWS.showToast('Digital Consent Form Submitted Successfully!')">
              <i data-lucide="file-signature" style="width: 16px;"></i> Submit Digital Consent Form
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // SLIDE 8: DIGITAL LIFE CERTIFICATE
  slide8: function() {
    const jp = window.PENSION_MOCK_DATA.pensionerProfile.jeevanPramaan;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="award" style="width: 14px;"></i> SLIDE 08 / LIFE CERTIFICATE</div>
            <div class="slide-title-main">Digital Life Certificate Verification</div>
            <div class="slide-subtitle-main">Hassle-free annual life certificate submission via OTP & Aadhaar verification</div>
          </div>
          <button class="btn-emerald" onclick="window.FLOWS.simulateJeevanSubmission()">
            <i data-lucide="shield-check" style="width: 16px;"></i> Test OTP Life Certificate Submission
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between; background: #FFFFFF;">
            <div>
              <div style="font-weight: 800; color: #0B2545; font-size: 1.1rem; margin-bottom: 16px;">OTP-Based Verification Journey</div>
              
              <div style="display: flex; flex-direction: column; gap: 14px;">
                <div style="display: flex; gap: 14px; align-items: flex-start;">
                  <div style="width: 32px; height: 32px; background: #D1FAE5; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #059669; font-weight: 800;">1</div>
                  <div>
                    <div style="font-weight: 700; color: #0B2545; font-size: 0.9rem;">Open App & Select Life Certificate</div>
                    <div style="font-size: 0.8rem; color: #64748B;">Links with Aadhaar & registered mobile for OTP</div>
                  </div>
                </div>

                <div style="display: flex; gap: 14px; align-items: flex-start;">
                  <div style="width: 32px; height: 32px; background: #DBEAFE; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #1E3A8A; font-weight: 800;">2</div>
                  <div>
                    <div style="font-weight: 700; color: #0B2545; font-size: 0.9rem;">Aadhaar OTP Verification</div>
                    <div style="font-size: 0.8rem; color: #64748B;">OTP sent to Aadhaar-registered mobile for verification</div>
                  </div>
                </div>

                <div style="display: flex; gap: 14px; align-items: flex-start;">
                  <div style="width: 32px; height: 32px; background: #FEF3C7; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #B45309; font-weight: 800;">3</div>
                  <div>
                    <div style="font-weight: 700; color: #0B2545; font-size: 0.9rem;">Instant Verification & Certificate Generation</div>
                    <div style="font-size: 0.8rem; color: #64748B;">Generates Digital Life Certificate ID (DLC ID)</div>
                  </div>
                </div>
              </div>
            </div>

            <div style="background: #ECFDF5; border: 1.5px solid #A7F3D0; padding: 18px; border-radius: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-size: 0.75rem; color: #047857; font-weight: 800;">CURRENT PENSIONER CERTIFICATE</div>
                  <div style="font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 800; color: #0B2545;">${jp.status}</div>
                </div>
                <div style="text-align: right; font-size: 0.82rem; color: #334155;">
                  Valid Until: <b style="color: #059669;">${jp.validUntil}</b>
                </div>
              </div>
            </div>
          </div>

          <div style="display: grid; grid-template-rows: repeat(3, 1fr); gap: 12px;">
            <div class="glass-card" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 20px; background: #ECFDF5; border-color: #A7F3D0;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <i data-lucide="check-circle-2" style="color: #059669; width: 24px;"></i>
                <div>
                  <div style="font-weight: 800; color: #0B2545; font-size: 0.9rem;">Status: OTP VERIFIED & ACTIVE</div>
                  <div style="font-size: 0.78rem; color: #475569;">Certificate authenticated with UIDAI database.</div>
                </div>
              </div>
              <span class="badge badge-success">ACTIVE</span>
            </div>

            <div class="glass-card" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 20px; background: #FEF3C7; border-color: #FDE68A;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <i data-lucide="clock" style="color: #D97706; width: 24px;"></i>
                <div>
                  <div style="font-weight: 800; color: #0B2545; font-size: 0.9rem;">Status: UNDER VERIFICATION</div>
                  <div style="font-size: 0.78rem; color: #475569;">Pending Nodal Officer manual review (1-2 days).</div>
                </div>
              </div>
              <span class="badge badge-warning">PENDING</span>
            </div>

            <div class="glass-card" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 20px; background: #FEE2E2; border-color: #FCA5A5;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <i data-lucide="alert-triangle" style="color: #DC2626; width: 24px;"></i>
                <div>
                  <div style="font-weight: 800; color: #0B2545; font-size: 0.9rem;">Status: ACTION REQUIRED</div>
                  <div style="font-size: 0.78rem; color: #475569;">OTP verification failed. Re-submit or visit branch.</div>
                </div>
              </div>
              <span class="badge badge-danger">ACTION REQD</span>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // SLIDE 9: ADMIN WEB PORTAL DASHBOARD
  slide9: function() {
    const stats = window.PENSION_MOCK_DATA.adminStats;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="layout-dashboard" style="width: 14px;"></i> SLIDE 09 / ADMIN PORTAL OVERVIEW</div>
            <div class="slide-title-main">Admin Web Portal Dashboard</div>
            <div class="slide-subtitle-main">Institutional management desk for Bank CPPC Nodal Officers and Verification Teams</div>
          </div>
          <button class="btn-primary" onclick="window.APP.toggleSandboxView()">
            <i data-lucide="external-link" style="width: 16px;"></i> Open Live Interactive Portal
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 240px 1fr; gap: 24px;">
          <div style="background: #0B2545; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; color: #FFF;">
            <div>
              <div style="font-size: 0.75rem; color: #A7F3D0; font-weight: 800; letter-spacing: 0.05em; margin-bottom: 16px;">NAVIGATION MENU</div>
              
              <div style="display: flex; flex-direction: column; gap: 6px;">
                <div style="padding: 10px 14px; background: #059669; border-radius: 8px; color: #FFF; font-weight: 700; font-size: 0.85rem; display: flex; align-items: center; gap: 10px;">
                  <i data-lucide="layout-dashboard" style="width: 16px;"></i> Dashboard
                </div>
                <div style="padding: 10px 14px; color: #CBD5E1; font-size: 0.85rem; font-weight: 600; display: flex; align-items: center; gap: 10px; cursor: pointer;" onclick="window.APP.goToSlide(10)">
                  <i data-lucide="users" style="width: 16px;"></i> User Approval
                </div>
                <div style="padding: 10px 14px; color: #CBD5E1; font-size: 0.85rem; font-weight: 600; display: flex; align-items: center; gap: 10px; cursor: pointer;" onclick="window.APP.goToSlide(11)">
                  <i data-lucide="upload-cloud" style="width: 16px;"></i> Data Upload
                </div>
                <div style="padding: 10px 14px; color: #CBD5E1; font-size: 0.85rem; font-weight: 600; display: flex; align-items: center; gap: 10px; cursor: pointer;" onclick="window.APP.goToSlide(12)">
                  <i data-lucide="bar-chart-3" style="width: 16px;"></i> Reports & Alerts
                </div>
              </div>
            </div>

            <div style="border-top: 1px solid rgba(255, 255, 255, 0.2); padding-top: 14px;">
              <div style="font-size: 0.78rem; color: #E2E8F0;">Officer: <b style="color: #FFF;">N. Swaminathan</b></div>
              <div style="font-size: 0.72rem; color: #A7F3D0; font-weight: 700;">Senior CPPC Officer</div>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;">
              <div class="glass-card" style="border-top: 4px solid #1E3A8A; background: #EFF6FF;">
                <div style="font-size: 0.75rem; color: #1E3A8A; font-weight: 800;">TOTAL PENSIONERS</div>
                <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #0B2545; margin: 4px 0;">${stats.totalPensioners}</div>
                <div style="font-size: 0.75rem; color: #059669; font-weight: 700;">↑ 4.2% growth YoY</div>
              </div>

              <div class="glass-card" style="border-top: 4px solid #059669; background: #ECFDF5;">
                <div style="font-size: 0.75rem; color: #047857; font-weight: 800;">ACTIVE APP USERS</div>
                <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #059669; margin: 4px 0;">${stats.activeAppUsers}</div>
                <div style="font-size: 0.75rem; color: #1E3A8A; font-weight: 700;">${stats.digitalAdoptionRate} Adoption</div>
              </div>

              <div class="glass-card" style="border-top: 4px solid #D97706; background: #FEF3C7;">
                <div style="font-size: 0.75rem; color: #B45309; font-weight: 800;">PENDING APPROVALS</div>
                <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #D97706; margin: 4px 0;">${stats.pendingApprovals}</div>
                <div style="font-size: 0.75rem; color: #B45309; font-weight: 700;">Requires Nodal Review</div>
              </div>

              <div class="glass-card" style="border-top: 4px solid #7C3AED; background: #F3E8FF;">
                <div style="font-size: 0.75rem; color: #7C3AED; font-weight: 800;">MONTHLY DISBURSEMENT</div>
                <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #0B2545; margin: 4px 0;">${stats.monthlyDisbursement}</div>
                <div style="font-size: 0.75rem; color: #64748B; font-weight: 700;">Processed by CPPC</div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; flex: 1;">
              <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between; background: #FFFFFF;">
                <div style="font-weight: 800; color: #0B2545; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
                  <span>Monthly Disbursement Trends</span>
                  <span class="badge badge-success">₹ 977.8 Cr Total</span>
                </div>
                <div style="height: 180px; position: relative;">
                  <canvas id="disbursementChartCanvas"></canvas>
                </div>
              </div>

              <div class="glass-card" style="display: flex; flex-direction: column; background: #FFFFFF;">
                <div style="font-weight: 800; color: #0B2545; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
                  <span>Real-Time Audit Activity Log</span>
                  <span class="badge badge-info">Live Stream</span>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.82rem; overflow-y: auto;">
                  <div style="padding: 10px 12px; background: #ECFDF5; border-radius: 6px; border-left: 4px solid #059669; color: #0B2545;">
                    <b>14:32 IST</b> — Data file CPPC_PENSION_JULY_2026.xlsx uploaded (9,850 records synced).
                  </div>
                  <div style="padding: 10px 12px; background: #EFF6FF; border-radius: 6px; border-left: 4px solid #1E3A8A; color: #0B2545;">
                    <b>14:15 IST</b> — Pensioner <b>Rajesh Kumar Sharma</b> submitted Grievance Ticket #GRV-2959.
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    `;
  },

  // SLIDE 10: ADMIN USER MANAGEMENT
  slide10: function() {
    const queue = window.PENSION_MOCK_DATA.pendingUserRegistrations;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="users" style="width: 14px;"></i> SLIDE 10 / USER APPROVAL WORKFLOW</div>
            <div class="slide-title-main">Admin User Approval & Management Desk</div>
            <div class="slide-subtitle-main">Review new pensioner app registrations, verify PPO records, and grant instant mobile access</div>
          </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; gap: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; background: #F8FAFC; padding: 14px 20px; border-radius: 12px; border: 1.5px solid #CBD5E1;">
            <div style="display: flex; gap: 12px; align-items: center;">
              <input type="text" placeholder="Search by Name, Employee ID or PPO..." style="padding: 8px 16px; background: #FFFFFF; border: 1.5px solid #CBD5E1; border-radius: 8px; color: #0B2545; width: 340px; font-size: 0.85rem; font-weight: 600;" onkeyup="window.FLOWS.filterUserTable(this.value)">
            </div>
            <div style="font-size: 0.85rem; color: #334155; font-weight: 700;">
              Showing <b>${queue.length}</b> Registration Requests
            </div>
          </div>

          <div class="glass-card" style="flex: 1; overflow-y: auto; padding: 0; background: #FFFFFF;">
            <table class="custom-table" id="adminUserTable">
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Pensioner Name</th>
                  <th>Emp ID & PPO</th>
                  <th>Mobile Number</th>
                  <th>Branch Circle</th>
                  <th>Reg Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${queue.map(u => `
                  <tr id="row-${u.id}">
                    <td style="font-family: monospace; font-weight: 800; color: #1E3A8A;">${u.id}</td>
                    <td style="font-weight: 800; color: #0B2545;">${u.name}</td>
                    <td>${u.empId} <br><span style="font-size: 0.75rem; color: #64748B;">${u.ppo}</span></td>
                    <td style="font-weight: 600;">${u.mobile}</td>
                    <td>${u.branch}</td>
                    <td>${u.date}</td>
                    <td>
                      <span class="badge ${u.status === 'Approved' ? 'badge-success' : u.status === 'Pending' ? 'badge-warning' : 'badge-danger'}" id="status-badge-${u.id}">
                        ${u.status}
                      </span>
                    </td>
                    <td>
                      ${u.status === 'Pending' ? `
                        <div style="display: flex; gap: 6px;">
                          <button class="btn-emerald" style="padding: 6px 12px; font-size: 0.78rem;" onclick="window.FLOWS.approveUser('${u.id}', '${u.name}')">
                            <i data-lucide="check" style="width: 14px;"></i> Approve
                          </button>
                        </div>
                      ` : `
                        <span style="font-size: 0.75rem; color: #64748B; font-weight: 700;">Processed</span>
                      `}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  // SLIDE 11: DATA UPLOAD AND VALIDATION
  slide11: function() {
    const sim = window.PENSION_MOCK_DATA.uploadSimulation;
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="upload-cloud" style="width: 14px;"></i> SLIDE 11 / DATA DISBURSEMENT ENGINE</div>
            <div class="slide-title-main">Data Upload & Automated Validation Workflow</div>
            <div class="slide-subtitle-main">Batch process 10,000+ monthly pension payroll records with automated error detection</div>
          </div>
          <button class="btn-emerald" onclick="window.FLOWS.simulateDataUpload()">
            <i data-lucide="refresh-cw" style="width: 16px;"></i> Run Upload Process Simulation
          </button>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 360px 1fr; gap: 24px;">
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="glass-card" style="border: 2px dashed #059669; text-align: center; padding: 28px 20px; border-radius: 16px; background: #ECFDF5;">
              <div style="width: 54px; height: 54px; background: #D1FAE5; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #059669;">
                <i data-lucide="file-spreadsheet" style="width: 28px;"></i>
              </div>
              <div style="font-weight: 800; color: #0B2545; font-size: 0.98rem;">Drag & Drop Pension Payroll File</div>
              <div style="font-size: 0.78rem; color: #64748B; margin-top: 4px;">Supports .xlsx, .csv (Max 50MB)</div>
              
              <button class="btn-primary" style="margin-top: 16px; font-size: 0.82rem;" onclick="window.FLOWS.simulateDataUpload()">
                Select Excel File
              </button>
            </div>

            <div class="glass-card" style="display: flex; flex-direction: column; gap: 12px; background: #FFFFFF;">
              <div style="font-weight: 800; color: #0B2545; font-size: 0.9rem; border-bottom: 2px solid #E2E8F0; padding-bottom: 8px;">
                BATCH SUMMARY METRICS
              </div>
              
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem;">
                <span style="color: #64748B;">Total Records:</span>
                <b style="color: #0B2545;" id="statTotal">${sim.totalRecords.toLocaleString()}</b>
              </div>

              <div style="display: flex; justify-content: space-between; font-size: 0.88rem;">
                <span style="color: #64748B;">Valid Records:</span>
                <b style="color: #059669;" id="statValid">${sim.validRecords.toLocaleString()}</b>
              </div>

              <div style="display: flex; justify-content: space-between; font-size: 0.88rem;">
                <span style="color: #64748B;">Flagged Errors:</span>
                <b style="color: #DC2626;" id="statInvalid">${sim.invalidRecords.toLocaleString()}</b>
              </div>
            </div>
          </div>

          <div class="glass-card" style="display: flex; flex-direction: column; background: #FFFFFF;">
            <div style="font-weight: 800; color: #0B2545; font-size: 1rem; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center;">
              <span>Automated Validation Error Log (150 Flagged)</span>
              <span class="badge badge-danger">Action Required</span>
            </div>

            <div style="overflow-y: auto; flex: 1;">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Row #</th>
                    <th>Emp ID</th>
                    <th>PPO Ref</th>
                    <th>Validation Discrepancy</th>
                    <th>Suggested Resolution</th>
                  </tr>
                </thead>
                <tbody>
                  ${sim.errorLog.map(err => `
                    <tr>
                      <td style="font-weight: 800; color: #D97706;">Row ${err.row}</td>
                      <td style="font-weight: 700; color: #0B2545;">${err.empId}</td>
                      <td style="font-size: 0.78rem; color: #64748B;">${err.ppo}</td>
                      <td style="color: #DC2626; font-weight: 700; font-size: 0.82rem;">${err.issue}</td>
                      <td style="color: #1E3A8A; font-weight: 700; font-size: 0.82rem;">${err.suggestedFix}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // SLIDE 12: REPORTS, NOTIFICATIONS & PLATFORM SUMMARY
  slide12: function() {
    return `
      <div style="height: 100%; display: flex; flex-direction: column;">
        <div class="slide-header">
          <div>
            <div class="slide-num-tag"><i data-lucide="bar-chart-3" style="width: 14px;"></i> SLIDE 12 / PLATFORM ECOSYSTEM WRAP</div>
            <div class="slide-title-main">Reports, Notifications & Complete Ecosystem Summary</div>
            <div class="slide-subtitle-main">Comprehensive reporting, targeted SMS/Push broadcast engine, and institutional value delivery</div>
          </div>
        </div>

        <div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div class="glass-card" style="border-left: 5px solid #059669; background: #ECFDF5;">
              <div style="font-weight: 800; color: #0B2545; font-size: 1.05rem; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                <span>Automated Audit & Compliance Reports</span>
                <i data-lucide="file-text" style="color: #059669;"></i>
              </div>
              
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <button class="btn-secondary" style="font-size: 0.8rem; justify-content: center;" onclick="window.FLOWS.simulateExportReport('Monthly Disbursement')">
                  <i data-lucide="download" style="width: 14px;"></i> Disbursement (PDF)
                </button>
                <button class="btn-secondary" style="font-size: 0.8rem; justify-content: center;" onclick="window.FLOWS.simulateExportReport('Jeevan Verification')">
                  <i data-lucide="download" style="width: 14px;"></i> Life Cert (Excel)
                </button>
                <button class="btn-secondary" style="font-size: 0.8rem; justify-content: center;" onclick="window.FLOWS.simulateExportReport('Grievance Audit')">
                  <i data-lucide="download" style="width: 14px;"></i> Grievance Audit
                </button>
                <button class="btn-secondary" style="font-size: 0.8rem; justify-content: center;" onclick="window.FLOWS.simulateExportReport('Mediclaim Coverage')">
                  <i data-lucide="download" style="width: 14px;"></i> Mediclaim Census
                </button>
              </div>
            </div>

            <div class="glass-card" style="border-left: 5px solid #D97706; background: #FEF3C7;">
              <div style="font-weight: 800; color: #0B2545; font-size: 1.05rem; margin-bottom: 8px;">
                Targeted Broadcast Notification Dispatcher
              </div>
              <p style="font-size: 0.85rem; color: #475569; margin-bottom: 14px; line-height: 1.4;">
                Dispatch urgent notices, life certificate submission alerts, or pension credit confirmations across 1.42 Lakh pensioners.
              </p>
              
              <button class="btn-emerald" style="width: 100%; justify-content: center;" onclick="window.FLOWS.openModal('broadcastModal')">
                <i data-lucide="send" style="width: 16px;"></i> Compose Targeted Pensioner Notice
              </button>
            </div>
          </div>

          <div class="glass-card" style="background: linear-gradient(135deg, #0B2545, #1E3A8A); border: 2px solid #059669; display: flex; flex-direction: column; justify-content: space-between; padding: 28px; color: #FFF;">
            <div>
              <div style="display: inline-flex; align-items: center; gap: 6px; color: #A7F3D0; font-weight: 800; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 14px;">
                <i data-lucide="award" style="width: 16px;"></i> THE BANKING EXCELLENCE STANDARD
              </div>
              
              <h2 style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #FFF; line-height: 1.25; margin-bottom: 16px;">
                "One Connected Platform. Better Pensioner Experience. Smarter Administration."
              </h2>

              <ul style="font-size: 0.92rem; color: #E2E8F0; line-height: 1.8; padding-left: 20px;">
                <li><b>Zero Branch Visits:</b> Senior pensioners verify life certificates from home using OTP verification.</li>
                <li><b>Institutional Efficiency:</b> CPPC officers reduce batch verification time by 85%.</li>
                <li><b>100% Audit Compliance:</b> Complete digital paper trail for every disbursement and grievance.</li>
              </ul>
            </div>

            <div style="text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.2); padding-top: 16px; margin-top: 20px;">
              <button class="btn-emerald" onclick="window.APP.goToSlide(1)" style="font-size: 0.9rem; padding: 12px 24px;">
                <i data-lucide="rotate-ccw" style="width: 16px;"></i> Replay Presentation
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
