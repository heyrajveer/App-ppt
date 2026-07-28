/* ==========================================================================
   BANKING PENSIONER PLATFORM - INTERACTIVE FLOWS & EMULATOR CONTROLLER
   ========================================================================== */

window.FLOWS = {
  currentMobileTab: 'dashboard',
  grievanceSubTab: 'list', // 'list' or 'new'
  announcementFilter: 'all', // 'all', 'urgent', 'policy', 'general'

  // Render Mobile App Screens inside Phone Frame (Matching Attached Designs)
  renderMobileScreen: function(screenName, containerId = 'mobileScreenContainer') {
    const el = document.getElementById(containerId) || document.getElementById('slide5MobileContainer');
    if (!el) return;
    this.currentMobileTab = screenName;
    const prof = window.PENSION_MOCK_DATA.pensionerProfile;
    const gData = window.PENSION_MOCK_DATA.grievancesSummary;
    const aData = window.PENSION_MOCK_DATA.announcementsSummary;
    const lData = window.PENSION_MOCK_DATA.leadGeneration;

    let html = '';

    // 1. DASHBOARD SCREEN
    if (screenName === 'dashboard') {
      html = `
        <div style="background: linear-gradient(135deg, #0F382C 0%, #144534 100%); color: #FFF; padding: 18px 16px; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 0.7rem; color: #A7F3D0;">Good Morning</div>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.15rem; font-weight: 700; color: #FFF;">Mr. ${prof.name}</div>
            </div>
            <div style="width: 34px; height: 34px; background: rgba(255,255,255,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; color: var(--gold-main); font-weight: 700;">
              RK
            </div>
          </div>

          <div style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 14px; margin-top: 14px;">
            <div style="font-size: 0.65rem; color: #A7F3D0; font-weight: 600;">JUNE PENSION CREDITED</div>
            <div style="font-family: 'Outfit', sans-serif; font-size: 1.5rem; font-weight: 700; color: #5EEAD4; margin: 2px 0;">
              ₹ ${prof.monthlyPension.toLocaleString('en-IN')}
            </div>
            <div style="font-size: 0.65rem; color: #CBD5E1;">PPO Ref: ${prof.ppoNumber}</div>
          </div>
        </div>

        <div style="padding: 14px; display: flex; flex-direction: column; gap: 12px;">
          <div style="font-size: 0.75rem; font-weight: 700; color: #1E293B; text-transform: uppercase;">Quick Actions</div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div onclick="window.FLOWS.openModal('pensionSlipModal')" style="background: #FFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px; text-align: center; cursor: pointer; box-shadow: var(--shadow-sm);">
              <i data-lucide="file-text" style="width: 20px; color: #144534; margin-bottom: 4px;"></i>
              <div style="font-size: 0.75rem; font-weight: 600; color: #1E293B;">Pension Slip</div>
            </div>

            <div onclick="window.FLOWS.openModal('idCardModal')" style="background: #FFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px; text-align: center; cursor: pointer; box-shadow: var(--shadow-sm);">
              <i data-lucide="credit-card" style="width: 20px; color: var(--gold-main); margin-bottom: 4px;"></i>
              <div style="font-size: 0.75rem; font-weight: 600; color: #1E293B;">ID Card</div>
            </div>

            <div onclick="window.FLOWS.renderMobileScreen('grievances')" style="background: #FFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px; text-align: center; cursor: pointer; box-shadow: var(--shadow-sm);">
              <i data-lucide="message-square" style="width: 20px; color: #2563EB; margin-bottom: 4px;"></i>
              <div style="font-size: 0.75rem; font-weight: 600; color: #1E293B;">Grievances</div>
            </div>

            <div onclick="window.FLOWS.renderMobileScreen('announcements')" style="background: #FFF; border: 1px solid #E2E8F0; border-radius: 10px; padding: 12px; text-align: center; cursor: pointer; box-shadow: var(--shadow-sm);">
              <i data-lucide="bell" style="width: 20px; color: #D97706; margin-bottom: 4px;"></i>
              <div style="font-size: 0.75rem; font-weight: 600; color: #1E293B;">Announcements</div>
            </div>
          </div>

          <div style="background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 10px; padding: 12px; display: flex; align-items: center; gap: 10px;">
            <i data-lucide="check-circle-2" style="width: 18px; color: #047857;"></i>
            <div style="font-size: 0.7rem; color: #065F46;"><b>Life Certificate Status: Verified</b><br>Valid until 30 Nov 2026</div>
          </div>
        </div>
      `;
    }

    // 2. LIFE CERTIFICATE SCREEN
    else if (screenName === 'jeevan') {
      html = `
        <div style="background: #0F382C; color: #FFF; padding: 16px; display: flex; align-items: center; justify-content: space-between;">
          <div style="font-weight: 700; font-size: 0.95rem;">Life Certificate (OTP)</div>
          <span class="badge badge-success">VERIFIED</span>
        </div>
        <div style="padding: 16px; text-align: center; display: flex; flex-direction: column; gap: 14px;">
          <div style="width: 70px; height: 70px; background: rgba(16, 185, 129, 0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 10px auto; color: #059669;">
            <i data-lucide="award" style="width: 36px; height: 36px;"></i>
          </div>
          <div style="font-size: 0.9rem; font-weight: 700; color: #0F172A;">Digital Life Certificate Active</div>
          <div style="font-size: 0.75rem; color: #64748B;">Valid until 30 Nov 2026. Next OTP submission recommended in Oct 2026.</div>
          <button class="btn-emerald" style="justify-content: center; font-size: 0.8rem;" onclick="window.FLOWS.simulateJeevanSubmission()">
            <i data-lucide="shield-check" style="width: 16px;"></i> Submit via Aadhaar OTP
          </button>
        </div>
      `;
    }

    // 3. PENSION GRIEVANCES SCREEN (Matches Image 1 & 4)
    else if (screenName === 'grievances') {
      html = `
        <div style="background: #0F382C; color: #FFF; padding: 14px 16px 0 16px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
            <i data-lucide="arrow-left" style="width: 18px; cursor: pointer;" onclick="window.FLOWS.renderMobileScreen('dashboard')"></i>
            <div style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; font-weight: 700;">Pension Grievances</div>
          </div>

          <!-- Sub Tabs: My Grievances vs Submit New -->
          <div style="display: flex; gap: 20px; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 8px;">
            <span onclick="window.FLOWS.grievanceSubTab='list'; window.FLOWS.renderMobileScreen('grievances');" style="font-size: 0.8rem; font-weight: 600; cursor: pointer; color: ${this.grievanceSubTab === 'list' ? '#FFF' : '#A7F3D0'}; border-bottom: ${this.grievanceSubTab === 'list' ? '2px solid #5EEAD4' : 'none'}; padding-bottom: 4px;">
              My Grievances
            </span>
            <span onclick="window.FLOWS.grievanceSubTab='new'; window.FLOWS.renderMobileScreen('grievances');" style="font-size: 0.8rem; font-weight: 600; cursor: pointer; color: ${this.grievanceSubTab === 'new' ? '#FFF' : '#A7F3D0'}; border-bottom: ${this.grievanceSubTab === 'new' ? '2px solid #5EEAD4' : 'none'}; padding-bottom: 4px;">
              Submit New
            </span>
          </div>
        </div>

        ${this.grievanceSubTab === 'list' ? `
          <!-- KPI Summary Cards (Matching Image 1) -->
          <div style="padding: 14px; display: flex; flex-direction: column; gap: 12px;">
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;">
              <div style="background: #FEF3C7; border-radius: 10px; padding: 10px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: 800; color: #B45309;">${gData.open}</div>
                <div style="font-size: 0.65rem; font-weight: 700; color: #B45309;">Open</div>
              </div>
              <div style="background: #DBEAFE; border-radius: 10px; padding: 10px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: 800; color: #1D4ED8;">${gData.inProgress}</div>
                <div style="font-size: 0.65rem; font-weight: 700; color: #1D4ED8;">In Progress</div>
              </div>
              <div style="background: #D1FAE5; border-radius: 10px; padding: 10px; text-align: center;">
                <div style="font-size: 1.2rem; font-weight: 800; color: #065F46;">${gData.resolved}</div>
                <div style="font-size: 0.65rem; font-weight: 700; color: #065F46;">Resolved</div>
              </div>
            </div>

            <!-- Grievance Tickets List (Matching Image 1) -->
            ${gData.tickets.map(t => `
              <div style="background: #FFF; border-radius: 12px; padding: 12px; border: 1px solid #E2E8F0; box-shadow: var(--shadow-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                  <span style="font-family: monospace; font-weight: 700; font-size: 0.75rem; color: #059669;">${t.id}</span>
                  <span class="badge ${t.statusClass}">${t.status}</span>
                </div>
                <div style="font-size: 0.8rem; font-weight: 700; color: #0F172A; line-height: 1.3;">${t.title}</div>
                <div style="display: flex; justify-content: space-between; font-size: 0.65rem; color: #64748B; margin-top: 6px;">
                  <span>${t.category}</span>
                  <span>${t.date}</span>
                </div>
                ${t.note ? `<div style="font-size: 0.65rem; color: #2563EB; margin-top: 6px; font-weight: 500;">ℹ ${t.note}</div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : `
          <!-- Submit New Grievance Form (Matching Image 4) -->
          <div style="padding: 14px; display: flex; flex-direction: column; gap: 12px; font-size: 0.75rem;">
            
            <div>
              <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; text-transform: uppercase; font-size: 0.65rem;">Grievance Category</label>
              <select style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; background: #FFF; color: #0F172A; font-size: 0.75rem;">
                <option>Select category...</option>
                <option>Pension Delay</option>
                <option>Calculation Error</option>
                <option>Mediclaim Issue</option>
              </select>
            </div>

            <div>
              <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; text-transform: uppercase; font-size: 0.65rem;">Subject</label>
              <input type="text" placeholder="Brief description of your issue" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; background: #FFF; color: #0F172A; font-size: 0.75rem;">
            </div>

            <div>
              <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; text-transform: uppercase; font-size: 0.65rem;">Description</label>
              <textarea placeholder="Provide detailed information about your grievance..." style="width: 100%; height: 70px; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; background: #FFF; color: #0F172A; font-size: 0.75rem;"></textarea>
            </div>

            <div>
              <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; text-transform: uppercase; font-size: 0.65rem;">Supporting Documents (Optional)</label>
              <div style="background: #F0FDF4; border: 1px dashed #34D399; border-radius: 8px; padding: 10px; text-align: center;">
                <i data-lucide="file-text" style="width: 18px; color: #059669;"></i>
                <div style="font-weight: 700; color: #065F46; margin-top: 2px;">pension_slip_june.pdf</div>
                <div style="font-size: 0.6rem; color: #047857;">Tap to change</div>
              </div>
            </div>

            <div style="background: #ECFDF5; border: 1px solid #A7F3D0; padding: 8px; border-radius: 8px; font-size: 0.65rem; color: #065F46;">
              <b>Expected Resolution:</b> 5-7 working days. You will receive an SMS update on registered mobile at each stage of resolution.
            </div>

            <button class="btn-emerald" style="width: 100%; justify-content: center; margin-top: 4px;" onclick="window.FLOWS.submitNewGrievance()">
              Submit Grievance
            </button>

          </div>
        `}
      `;
    }

    // 4. ANNOUNCEMENTS SCREEN (Matches Image 2 & 3)
    else if (screenName === 'announcements') {
      const filtered = aData.items.filter(item => {
        if (this.announcementFilter === 'all') return true;
        if (this.announcementFilter === 'urgent') return item.tag === 'URGENT';
        if (this.announcementFilter === 'policy') return item.tag === 'POLICY UPDATE';
        if (this.announcementFilter === 'general') return item.tag === 'GENERAL';
        return true;
      });

      html = `
        <div style="background: #0F382C; color: #FFF; padding: 14px 16px 10px 16px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <i data-lucide="arrow-left" style="width: 18px; cursor: pointer;" onclick="window.FLOWS.renderMobileScreen('dashboard')"></i>
              <div style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; font-weight: 700;">Announcements</div>
            </div>
            <span style="background: #EF4444; color: #FFF; font-size: 0.65rem; font-weight: 700; padding: 2px 8px; border-radius: 12px;">
              ${aData.unreadCount} New
            </span>
          </div>

          <!-- Filter Pill Buttons (Matching Image 2) -->
          <div style="display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px;">
            ${['all', 'urgent', 'policy', 'general'].map(f => `
              <button onclick="window.FLOWS.announcementFilter='${f}'; window.FLOWS.renderMobileScreen('announcements');" style="padding: 4px 12px; border-radius: 16px; border: none; font-size: 0.7rem; font-weight: 600; cursor: pointer; background: ${this.announcementFilter === f ? '#FFF' : 'rgba(255,255,255,0.15)'}; color: ${this.announcementFilter === f ? '#0F382C' : '#A7F3D0'};">
                ${f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            `).join('')}
          </div>
        </div>

        <div style="padding: 12px; display: flex; flex-direction: column; gap: 10px;">
          ${filtered.map(item => `
            <div style="background: #FFF; border-radius: 12px; padding: 12px; border: 1px solid #E2E8F0; box-shadow: var(--shadow-sm);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span class="badge ${item.tagClass}">${item.tag}</span>
                <span style="font-size: 0.65rem; color: #64748B;">${item.date}</span>
              </div>

              <div style="font-size: 0.8rem; font-weight: 700; color: #0F172A; margin-bottom: 4px;">${item.title}</div>
              <div style="font-size: 0.7rem; color: #475569; line-height: 1.4;">${item.body}</div>

              ${item.isUrgentNotice ? `
                <div style="background: #FEF2F2; border: 1px solid #FECACA; padding: 6px 10px; border-radius: 6px; margin-top: 8px; font-size: 0.65rem; color: #991B1B; display: flex; align-items: center; gap: 6px;">
                  <i data-lucide="alert-triangle" style="width: 14px;"></i>
                  <span>This is an urgent notice. Please take necessary action before deadline.</span>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    // 5. LEAD GENERATION SCREEN (Matches Image 5)
    else if (screenName === 'leadgen') {
      html = `
        <div style="background: #0F382C; color: #FFF; padding: 14px 16px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <i data-lucide="arrow-left" style="width: 18px; cursor: pointer;" onclick="window.FLOWS.renderMobileScreen('dashboard')"></i>
            <div style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; font-weight: 700;">Referral Lead Generation</div>
          </div>
        </div>

        <div style="padding: 12px; display: flex; flex-direction: column; gap: 12px; font-size: 0.75rem;">
          
          <div style="background: #F3E8FF; border: 1px solid #D8B4FE; border-radius: 10px; padding: 10px; color: #581C87; font-size: 0.65rem;">
            ℹ Lead will be submitted under your name: <b>${lData.referrerName}</b>. Referral rewards subject to product conversion.
          </div>

          <div>
            <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; font-size: 0.65rem;">FULL NAME</label>
            <input type="text" placeholder="Enter referee name..." style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 0.75rem;">
          </div>

          <div>
            <label style="display: block; font-weight: 700; color: #475569; margin-bottom: 4px; font-size: 0.65rem;">MOBILE NUMBER</label>
            <input type="text" placeholder="10-digit number" style="width: 100%; padding: 8px; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 0.75rem;">
          </div>

          <button style="background: linear-gradient(135deg, #7C3AED, #6D28D9); color: #FFF; border: none; padding: 10px; border-radius: 10px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;" onclick="window.FLOWS.submitLeadForm()">
            <i data-lucide="send" style="width: 16px;"></i> Submit Lead
          </button>

          <div style="border-top: 1px solid #E2E8F0; padding-top: 10px;">
            <div style="font-weight: 700; color: #475569; font-size: 0.65rem; text-transform: uppercase; margin-bottom: 8px;">Recent Submissions</div>
            
            ${lData.recentSubmissions.map(s => `
              <div style="background: #FFF; border-radius: 8px; padding: 8px 10px; border: 1px solid #E2E8F0; display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <div>
                  <div style="font-weight: 700; color: #0F172A;">${s.name}</div>
                  <div style="font-size: 0.65rem; color: #64748B;">${s.product} • ${s.date}</div>
                </div>
                <span class="badge ${s.statusClass}">${s.status}</span>
              </div>
            `).join('')}
          </div>

        </div>
      `;
    }

    // 6. PROFILE SCREEN
    else if (screenName === 'profile') {
      html = `
        <div style="background: #0F382C; color: #FFF; padding: 16px;">
          <div style="font-weight: 700; font-size: 1rem;">Pensioner Profile</div>
        </div>
        <div style="padding: 14px; font-size: 0.8rem; display: flex; flex-direction: column; gap: 10px;">
          <div><span style="color: #64748B;">Name:</span> <b>${prof.name}</b></div>
          <div><span style="color: #64748B;">Employee ID:</span> <b>${prof.employeeId}</b></div>
          <div><span style="color: #64748B;">PPO No:</span> <b>${prof.ppoNumber}</b></div>
          <div><span style="color: #64748B;">Bank Account:</span> <b>${prof.bankAccount}</b></div>
          <div><span style="color: #64748B;">Mobile:</span> <b>${prof.mobile}</b></div>
        </div>
      `;
    }

    el.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  // Submit Lead Form Simulation
  submitLeadForm: function() {
    this.openModal('leadSubmittedModal');
    this.showToast('Lead ID LGN-8510 Submitted Successfully!');
  },

  // Submit New Grievance Simulation
  submitNewGrievance: function() {
    this.showToast('Grievance Ticket #GRV-2959 Created Successfully!');
    this.grievanceSubTab = 'list';
    this.renderMobileScreen('grievances');
  },

  // Modal Open & Close Handler
  openModal: function(modalId) {
    const backdrop = document.getElementById('globalModalBackdrop');
    const titleEl = document.getElementById('modalTitle');
    const bodyEl = document.getElementById('modalBody');
    if (!backdrop || !titleEl || !bodyEl) return;

    const prof = window.PENSION_MOCK_DATA.pensionerProfile;

    if (modalId === 'leadSubmittedModal') {
      titleEl.innerText = "Lead Submitted!";
      bodyEl.innerHTML = `
        <div style="text-align: center; padding: 10px;">
          <div style="width: 50px; height: 50px; background: rgba(124, 58, 237, 0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; color: #7C3AED;">
            <i data-lucide="check-circle" style="width: 28px;"></i>
          </div>
          <b style="font-size: 1.1rem; color: #0F172A;">Lead ID: LGN-8510</b>
          <p style="font-size: 0.85rem; color: #64748B; margin-top: 6px; line-height: 1.5;">
            Our banking desk team will contact the referred person within 2 working days. Referral credit will update upon product conversion.
          </p>
          <button class="btn-emerald" style="margin-top: 16px;" onclick="window.FLOWS.closeModal()">
            Done
          </button>
        </div>
      `;
    } else if (modalId === 'pensionSlipModal') {
      titleEl.innerText = "Official Pension Slip — June 2026";
      bodyEl.innerHTML = `
        <div style="font-size: 0.85rem; color: #0F172A; line-height: 1.6;">
          <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #0F382C; padding-bottom: 10px; margin-bottom: 16px;">
            <div>
              <b style="color: #0F382C; font-size: 1rem;">APEX INTERNATIONAL BANK</b><br>
              <span style="color: #64748B; font-size: 0.75rem;">Central Pension Processing Cell (CPPC)</span>
            </div>
            <div style="text-align: right; font-size: 0.75rem;">
              <b>PAY ADVICE SLIP</b><br>Month: June 2026
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; background: #F8FAFC; padding: 12px; border-radius: 8px; margin-bottom: 16px;">
            <div>Pensioner: <b>${prof.name}</b></div>
            <div>PPO No: <b>${prof.ppoNumber}</b></div>
            <div>Category: <b>${prof.pensionCategory}</b></div>
            <div>Bank Acc: <b>${prof.bankAccount}</b></div>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr style="background: #F1F5F9; border-bottom: 1px solid #CBD5E1;">
              <th style="padding: 8px; text-align: left;">Earning Head</th>
              <th style="padding: 8px; text-align: right;">Amount (₹)</th>
            </tr>
            <tr><td style="padding: 6px 8px;">Basic Pension</td><td style="padding: 6px 8px; text-align: right;">52,000.00</td></tr>
            <tr><td style="padding: 6px 8px;">Dearness Relief (DA @ 31.6%)</td><td style="padding: 6px 8px; text-align: right;">16,450.00</td></tr>
            <tr style="border-top: 1px solid #E2E8F0; font-weight: 700;"><td style="padding: 8px;">Gross Pension</td><td style="padding: 8px; text-align: right; color: #059669;">₹ 68,450.00</td></tr>
            <tr><td style="padding: 6px 8px; color: #EF4444;">Less: Medical Trust Contribution</td><td style="padding: 6px 8px; text-align: right; color: #EF4444;">- 2,400.00</td></tr>
            <tr style="border-top: 2px solid #0F172A; font-size: 1rem; font-weight: 700; background: #ECFDF5;"><td style="padding: 10px;">Net Pension Disbursed</td><td style="padding: 10px; text-align: right; color: #059669;">₹ 66,050.00</td></tr>
          </table>

          <div style="text-align: center; margin-top: 20px;">
            <button class="btn-emerald" onclick="window.FLOWS.showToast('Downloading Pension_Slip_June_2026.pdf...'); window.FLOWS.closeModal();">
              <i data-lucide="download" style="width: 16px;"></i> Save Official PDF Document
            </button>
          </div>
        </div>
      `;
    } else if (modalId === 'idCardModal') {
      titleEl.innerText = "Digital Pensioner ID Card";
      bodyEl.innerHTML = `
        <div style="text-align: center;">
          <div style="background: linear-gradient(135deg, #0F382C, #144534); color: #FFF; border: 2px solid #D4AF37; border-radius: 16px; padding: 24px; text-align: left; position: relative; box-shadow: 0 10px 25px rgba(0,0,0,0.3);">
            <div style="display: flex; justify-content: space-between;">
              <b style="color: #D4AF37; letter-spacing: 0.05em; font-size: 0.85rem;">APEX BANK PENSIONER IDENTIFICATION</b>
              <span style="background: #10B981; color: #FFF; font-size: 0.65rem; font-weight: 700; padding: 2px 8px; border-radius: 10px;">ACTIVE</span>
            </div>
            <div style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; font-weight: 700; margin-top: 14px;">${prof.name}</div>
            <div style="font-size: 0.8rem; color: #A7F3D0;">${prof.designation}</div>
            <div style="margin-top: 16px; font-size: 0.8rem; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
              <div>PPO No: <b>${prof.ppoNumber}</b></div>
              <div>Retirement: <b>${prof.retirementDate}</b></div>
              <div>Bank Acc: <b>${prof.bankAccount}</b></div>
              <div>Aadhaar (Last 4): <b>${prof.aadhaarLast4}</b></div>
            </div>
          </div>
          <button class="btn-primary" style="margin-top: 20px;" onclick="window.FLOWS.showToast('ID Card Saved to Photos'); window.FLOWS.closeModal();">
            <i data-lucide="download" style="width: 16px;"></i> Download Watermarked Card
          </button>
        </div>
      `;
    }

    backdrop.classList.add('active');
    if (window.lucide) window.lucide.createIcons();
  },

  closeModal: function() {
    const backdrop = document.getElementById('globalModalBackdrop');
    if (backdrop) backdrop.classList.remove('active');
  },

  showToast: function(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `<i data-lucide="check-circle-2" style="color: var(--accent-mint); width: 20px;"></i> <span>${message}</span>`;
    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(40px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  simulateOTPFlow: function() {
    const statusBadge = document.getElementById('otpStatusBadge');
    const content = document.getElementById('otpStepContent');
    if (!statusBadge || !content) return;

    statusBadge.innerText = "Sending SMS OTP...";
    statusBadge.className = "badge badge-warning";
    content.innerHTML = `
      <div style="text-align: center; padding: 10px;">
        <i data-lucide="loader" class="spin" style="width: 24px; color: var(--sky-blue); margin-bottom: 8px;"></i>
        <div>OTP SMS sent to registered mobile <b>+91 98765 43210</b></div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      statusBadge.innerText = "OTP Received (4829)";
      statusBadge.className = "badge badge-info";
      content.innerHTML = `
        <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid var(--accent-mint); padding: 12px; border-radius: 8px;">
          <div style="font-size: 0.8rem; color: #CBD5E1;">Simulating auto-reading SMS code:</div>
          <div style="font-size: 1.5rem; font-weight: 700; letter-spacing: 0.3em; color: var(--accent-mint); margin: 6px 0;">4 8 2 9</div>
          <div style="font-size: 0.75rem; color: var(--accent-mint);">✓ Verified with Core Banking Gateway!</div>
        </div>
      `;
      this.showToast("OTP Verification Successful (Code: 4829)");
    }, 1500);
  },

  simulateAdminApproval: function() {
    const statusBadge = document.getElementById('otpStatusBadge');
    const content = document.getElementById('otpStepContent');
    if (!statusBadge || !content) return;

    statusBadge.innerText = "Reviewing Registration...";
    statusBadge.className = "badge badge-warning";
    content.innerHTML = `
      <div style="text-align: center; padding: 10px;">
        <i data-lucide="loader" class="spin" style="width: 24px; color: var(--gold-main); margin-bottom: 8px;"></i>
        <div>Bank CPPC Nodal Officer reviewing Employee ID & PPO Records...</div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      statusBadge.innerText = "ACCOUNT APPROVED & ACTIVATED";
      statusBadge.className = "badge badge-success";
      content.innerHTML = `
        <div style="background: rgba(16, 185, 129, 0.12); border: 1px solid var(--accent-mint); padding: 14px; border-radius: 8px;">
          <div style="font-size: 0.8rem; color: #A7F3D0; font-weight: 700;">Nodal Officer Approval Granted:</div>
          <div style="font-size: 1rem; font-weight: 700; color: #FFF; margin: 4px 0;">✓ Account Activated for Rajesh Kumar</div>
          <div style="font-size: 0.8rem; color: var(--sky-blue); margin-top: 6px;">Pensioner enters secure 4-digit mPIN → Logs in to full Mobile Dashboard!</div>
        </div>
      `;
      this.showToast("Admin Approval Granted! mPIN Login Enabled.");
    }, 1500);
  },

  approveUser: function(reqId, userName) {
    const badge = document.getElementById(`status-badge-${reqId}`);
    if (badge) {
      badge.innerText = "Approved";
      badge.className = "badge badge-success";
    }
    this.showToast(`Registration request ${reqId} for ${userName} Approved!`);
  },

  rejectUser: function(reqId, userName) {
    const badge = document.getElementById(`status-badge-${reqId}`);
    if (badge) {
      badge.innerText = "Rejected";
      badge.className = "badge badge-danger";
    }
    this.showToast(`Registration request ${reqId} for ${userName} Rejected.`);
  },

  filterUserTable: function(query) {
    const rows = document.querySelectorAll('#adminUserTable tbody tr');
    const q = query.toLowerCase();
    rows.forEach(r => {
      const text = r.innerText.toLowerCase();
      r.style.display = text.includes(q) ? '' : 'none';
    });
  },

  simulateDataUpload: function() {
    this.showToast("Simulating Excel Data Upload (10,000 Records)...");
    const totalEl = document.getElementById('statTotal');
    const validEl = document.getElementById('statValid');
    const invalidEl = document.getElementById('statInvalid');
    if (totalEl) totalEl.innerText = "Processing...";
    
    setTimeout(() => {
      if (totalEl) totalEl.innerText = "10,000";
      if (validEl) validEl.innerText = "9,850";
      if (invalidEl) invalidEl.innerText = "150";
      this.showToast("Upload Processed! 9,850 Valid, 150 Errors Flagged.");
    }, 1200);
  },

  simulateExportReport: function(reportName) {
    this.showToast(`Generating ${reportName} Report PDF... Download complete.`);
  },

  simulateVoiceGuidance: function() {
    this.showToast("🔊 Voice Guidance: 'Welcome Mr. Rajesh Kumar. Your June pension of ₹ 68,450 is credited.'");
  },

  simulateJeevanSubmission: function() {
    this.showToast("Sending Aadhaar OTP for Life Certificate verification...");
    setTimeout(() => {
      this.showToast("✅ OTP Verified! Life Certificate JP-9982-2026 Submitted Successfully.");
    }, 1800);
  }
};
