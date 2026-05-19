import { useMemo, useState } from 'react';

export default function FinTrackPrototype() {
  const [activeView, setActiveView] = useState('projects');
  const [selectedLLG, setSelectedLLG] = useState('All');
  const [selectedVillage, setSelectedVillage] = useState('All');

  const today = new Date();

  const databaseCollections = [
    { name:'Projects', fields:['Project ID','Project Name','Sector','LLG','Ward','Village','Budget','Progress','Start Date','Target Completion','Status','GPS Coordinates','Contractor','Timeline','Risk Rating'] },
    { name:'Contractors', fields:['Contractor ID','Company Name','Performance Score','Assigned Projects','Compliance Rating'] },
    { name:'Field Reports', fields:['Report ID','Officer','Project','GPS Verification','Photos','Progress Update','Timestamp'] },
    { name:'AI Alerts', fields:['Alert ID','Project','Severity','Trigger Type','Escalation Status'] },
    { name:'Audit Logs', fields:['User','Action','Project','Timestamp','Approval Status'] }
  ];

  const sectorAnalytics = [
    { sector:'Roads & Transport', investment:'K19.1m', allocation:'29%', status:'High Priority' },
    { sector:'Health', investment:'K18.0m', allocation:'27%', status:'High Priority' },
    { sector:'Housing', investment:'K12.0m', allocation:'18%', status:'High Priority' },
    { sector:'Justice', investment:'K10.0m', allocation:'15%', status:'High Priority' },
    { sector:'Education', investment:'K4.0m', allocation:'6%', status:'Medium Priority' },
    { sector:'Community', investment:'K3.0m', allocation:'5%', status:'Medium Priority' },
  ];

  const portfolioStatus = [
    { status:'Planning', projects:8, percent:'33%' },
    { status:'Mobilisation', projects:4, percent:'17%' },
    { status:'Active Delivery', projects:5, percent:'21%' },
    { status:'Near Completion', projects:2, percent:'8%' },
    { status:'Completed', projects:3, percent:'13%' },
    { status:'Delayed', projects:2, percent:'8%' },
  ];

  const transparencyMetrics = [
    { label:'Public Transparency Status', value:'ACTIVE' },
    { label:'Citizen View Access', value:'ONLINE' },
    { label:'Monthly Reports Published', value:'12' },
    { label:'District Accountability Score', value:'87%' },
  ];

  const presentationSlides = [
    'District Executive Overview',
    'LLG Performance Summary',
    'Sector Investment Allocation',
    'GIS Infrastructure Tracking',
    'AI Risk Escalation Dashboard',
    'Contractor Accountability Matrix',
    'Public Transparency Portal',
  ];

  const executiveMetrics = [
    { label:'Total Projects', value:'24' },
    { label:'Total Investment', value:'K66.1m' },
    { label:'Current 2026 Portfolio', value:'K29.1m' },
    { label:'Financial Utilisation', value:'48%' },
    { label:'Delivery Efficiency', value:'71%' },
    { label:'Strategic Risk', value:'Medium' },
  ];

  const masterplanProjects = [
    { id:'FDDA-001', name:'Braun Level 4 Hospital', sector:'Health', llg:'Kotte LLG', ward:'Braun', village:'Braun', budget:'TBD', status:'Planning', priority:'Tier 1', startDate:'2026-02-01', targetDate:'2027-03-31', progress:12 },
    { id:'FDDA-002', name:'Rural Lockup Construction', sector:'Justice', llg:'Burum LLG', ward:'Wasu', village:'Wasu Station', budget:'K10,000,000', status:'Procurement', priority:'Tier 1', startDate:'2026-04-01', targetDate:'2026-12-20', progress:18 },
    { id:'FDDA-003', name:'Kanengko – Gunuo Road', sector:'Roads & Transport', llg:'Burum LLG', ward:'Kanengko', village:'Gunuo', budget:'K9,800,000', status:'Planning', priority:'Tier 1', startDate:'2026-05-15', targetDate:'2027-05-30', progress:9 },
    { id:'FDDA-004', name:'Tigedu – Oligadu Road', sector:'Roads & Transport', llg:'Yabim LLG', ward:'Tigedu', village:'Oligadu', budget:'K4,800,000', status:'Planning', priority:'Tier 2', startDate:'2026-06-01', targetDate:'2027-02-28', progress:6 },
  ];

  const district = {
    name: 'Finschhafen District',
    province: 'Morobe Province',
    totalBudget: 'K66,122,850',
    spent: 'K5,200,000',
    delayedProjects: 2,
    completionRate: '58%',
    llgs: [
      { name: 'Burum LLG', score: 78, villages: ['Wasu Station', 'Gunuo', 'Kanengko'] },
      { name: 'Yabim LLG', score: 74, villages: ['Oligadu', 'Tigedu', 'Gagidu'] },
      { name: 'Kotte LLG', score: 86, villages: ['Gagidu', 'Braun', 'Sialum'] },
    ],
  };

  const userRoles = [
    { role: 'District MP', access: 'Full executive view', permission: 'View all projects, alerts, budgets and reports' },
    { role: 'DDA CEO', access: 'Full management control', permission: 'Approve updates, assign officers, review escalations' },
    { role: 'District Administrator', access: 'Administrative oversight', permission: 'Validate reports, monitor LLG performance, issue directions' },
    { role: 'Project Officer', access: 'Operational access', permission: 'Create inspections, update progress, upload evidence' },
    { role: 'LLG Manager', access: 'LLG-level access', permission: 'View and update projects within assigned LLG' },
    { role: 'Contractor', access: 'Limited project access', permission: 'Submit progress updates and supporting documents only' },
    { role: 'Public Viewer', access: 'Transparency portal', permission: 'View approved public project summaries only' },
  ];

  const auditLogs = [
    { user: 'Project Officer', action: 'Uploaded GPS verified site photo', project: 'Gagidu Health Post', time: '10:45 AM' },
    { user: 'LLG Manager', action: 'Submitted progress update', project: 'Burum Road Upgrade', time: '11:20 AM' },
    { user: 'DDA CEO', action: 'Reviewed critical delay alert', project: 'Gagidu Health Post', time: '12:05 PM' },
  ];

  const aiAlerts = [
    { level:'Critical', message:'Gagidu Health Post is 18 days behind schedule' },
    { level:'Warning', message:'Burum Road Upgrade budget trending 12% above target' },
    { level:'Info', message:'District HQ Redevelopment likely to complete early' },
  ];

  const mobileReports = [
    { officer:'Field Officer A', project:'Gagidu Health Post', update:'Photo + GPS verified', time:'10:45 AM' },
    { officer:'LLG Manager', project:'Burum Road Upgrade', update:'72% progress submitted', time:'11:20 AM' },
  ];

  const projects = [
    { id: 'FIN-000', name: 'District HQ Redevelopment', sector:'Governance', ward: 'Gagidu', village:'Gagidu', llg: 'Kotte LLG', contractor: 'Easy Finance Limited', budget: 'K1,900,000', progress: 85, startDate:'2026-01-15', targetDate:'2026-08-30', status: 'Green', lat: -6.601, lng: 147.868 },
    { id: 'FIN-001', name: 'Gagidu Health Post', sector:'Health', ward: 'Gagidu', village:'Gagidu', llg: 'Kotte LLG', contractor: 'NSK Building & Civil Construction Limited', budget: 'K2,400,000', progress: 45, startDate:'2026-03-01', targetDate:'2026-10-15', status: 'Yellow', lat: -6.598, lng: 147.872 },
    { id: 'FIN-002', name: 'Burum Road Upgrade', sector:'Roads & Transport', ward: 'Wasu', village:'Wasu Station', llg: 'Burum LLG', contractor: 'Naia Services Limited', budget: 'K5,800,000', progress: 72, startDate:'2026-02-10', targetDate:'2026-12-10', status: 'Green', lat: -6.230, lng: 147.015 },
    { id: 'FIN-003', name: 'Tigedu Village Water Supply', sector:'Community', ward:'Tigedu', village:'Tigedu', llg:'Yabim LLG', contractor:'Local Works Unit', budget:'K750,000', progress: 30, startDate:'2026-05-01', targetDate:'2026-11-30', status:'Yellow', lat:-6.610, lng:147.850 },
    { id: 'FIN-004', name: 'Braun School Rehabilitation', sector:'Education', ward:'Braun', village:'Braun', llg:'Kotte LLG', contractor:'District Works Team', budget:'K1,200,000', progress: 15, startDate:'2026-06-01', targetDate:'2027-01-20', status:'Blue', lat:-6.520, lng:147.910 }
  ];

  const navigationButtons = [
    { key:'projects', label:'Projects' },
    { key:'llgs', label:'LLGs' },
    { key:'villages', label:'Villages' },
    { key:'timeline', label:'Progress Dates' },
    { key:'reports', label:'Reports' },
    { key:'analytics', label:'Analytics' },
  ];

  const allProjects = [...projects, ...masterplanProjects];
  const allVillages = ['All', ...new Set(allProjects.map((p) => p.village).filter(Boolean))];
  const llgOptions = ['All', ...district.llgs.map((llg) => llg.name)];

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const llgMatch = selectedLLG === 'All' || project.llg === selectedLLG;
      const villageMatch = selectedVillage === 'All' || project.village === selectedVillage;
      return llgMatch && villageMatch;
    });
  }, [selectedLLG, selectedVillage]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getTimelineProgress = (startDate, targetDate) => {
    const start = new Date(startDate);
    const end = new Date(targetDate);
    const total = end - start;
    const elapsed = today - start;
    if (elapsed <= 0) return 0;
    if (elapsed >= total) return 100;
    return Math.round((elapsed / total) * 100);
  };

  const getDaysRemaining = (targetDate) => {
    const end = new Date(targetDate);
    const remaining = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    if (remaining < 0) return `${Math.abs(remaining)} days overdue`;
    return `${remaining} days remaining`;
  };

  const getStatusClass = (status) => {
    if (status === 'Green' || status === 'Completed') return 'bg-green-100 text-green-700 border-green-200';
    if (status === 'Yellow' || status === 'Procurement') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    if (status === 'Critical' || status === 'Delayed') return 'bg-red-100 text-red-700 border-red-200';
    return 'bg-blue-100 text-blue-700 border-blue-200';
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">FinTrack</h1>
        <p className="text-lg text-gray-600 mb-8">Phase 11 — Project, LLG, Village & Progressive Date Tracking Portal</p>

        <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-3xl p-8 md:p-10 shadow-2xl mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">FinTrack Executive Command Centre</h2>
          <p className="text-lg opacity-90 max-w-3xl">
            Finschhafen District Digital Infrastructure Monitoring & Accountability Platform
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            {transparencyMetrics.map((t,i)=>(
              <div key={i} className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <p className="text-sm opacity-80">{t.label}</p>
                <strong className="text-2xl">{t.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow mb-8 sticky top-4 z-10">
          <div className="flex flex-wrap gap-3">
            {navigationButtons.map((button) => (
              <button
                key={button.key}
                onClick={() => setActiveView(button.key)}
                className={`px-5 py-3 rounded-xl font-semibold transition ${
                  activeView === button.key
                    ? 'bg-slate-900 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          {executiveMetrics.map((m,i)=>(
            <div key={i} className="bg-white rounded-2xl p-5 md:p-6 shadow">
              <p className="text-sm text-gray-500">{m.label}</p>
              <strong className="text-2xl">{m.value}</strong>
            </div>
          ))}
        </div>

        {(activeView === 'projects' || activeView === 'timeline' || activeView === 'villages' || activeView === 'llgs') && (
          <div className="bg-white rounded-2xl p-6 shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4">Filter Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-gray-500">LLG</label>
                <select value={selectedLLG} onChange={(e) => setSelectedLLG(e.target.value)} className="w-full mt-1 border rounded-xl p-3 bg-white">
                  {llgOptions.map((llg) => <option key={llg}>{llg}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-500">Village</label>
                <select value={selectedVillage} onChange={(e) => setSelectedVillage(e.target.value)} className="w-full mt-1 border rounded-xl p-3 bg-white">
                  {allVillages.map((village) => <option key={village}>{village}</option>)}
                </select>
              </div>
              <div className="flex items-end">
                <button onClick={() => { setSelectedLLG('All'); setSelectedVillage('All'); }} className="w-full bg-slate-900 text-white rounded-xl p-3 font-semibold">
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {activeView === 'projects' && (
          <div className="bg-white rounded-2xl p-8 shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4">Project Buttons & Drilldown Register</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProjects.map((p, i) => (
                <div key={`${p.id}-${i}`} className="border rounded-2xl p-5 hover:shadow-lg transition">
                  <div className="flex justify-between gap-4">
                    <h3 className="font-semibold text-lg">{p.id} — {p.name}</h3>
                    <span className={`text-xs px-3 py-1 rounded-full border h-fit ${getStatusClass(p.status)}`}>{p.status}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{p.sector} | {p.llg} | Ward: {p.ward} | Village: {p.village}</p>
                  <p className="mt-2">Budget: <strong>{p.budget}</strong></p>
                  <p>Contractor: {p.contractor || 'To be assigned'}</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1"><span>Physical Progress</span><strong>{p.progress}%</strong></div>
                    <div className="h-3 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-800" style={{width:`${p.progress}%`}} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'timeline' && (
          <div className="bg-white rounded-2xl p-8 shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4">Progressive Date Tracker</h2>
            <p className="text-gray-600 mb-6">Each project now stores a start date, target completion date, physical progress percentage, timeline progress, and days remaining.</p>
            <div className="space-y-4">
              {filteredProjects.map((p, i) => {
                const timelineProgress = getTimelineProgress(p.startDate, p.targetDate);
                return (
                  <div key={`${p.id}-timeline-${i}`} className="border rounded-2xl p-5">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{p.id} — {p.name}</h3>
                        <p className="text-sm text-gray-500">{p.llg} | {p.village}</p>
                      </div>
                      <span className="bg-slate-100 rounded-xl px-4 py-2 text-sm font-semibold">{getDaysRemaining(p.targetDate)}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="bg-slate-50 rounded-xl p-4"><p className="text-sm text-gray-500">Start Date</p><strong>{formatDate(p.startDate)}</strong></div>
                      <div className="bg-slate-50 rounded-xl p-4"><p className="text-sm text-gray-500">Target Completion</p><strong>{formatDate(p.targetDate)}</strong></div>
                      <div className="bg-slate-50 rounded-xl p-4"><p className="text-sm text-gray-500">Physical Progress</p><strong>{p.progress}%</strong></div>
                    </div>
                    <div className="mt-5">
                      <div className="flex justify-between text-sm mb-1"><span>Timeline Used</span><strong>{timelineProgress}%</strong></div>
                      <div className="h-3 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-600" style={{width:`${timelineProgress}%`}} /></div>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1"><span>Actual Work Progress</span><strong>{p.progress}%</strong></div>
                      <div className="h-3 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-900" style={{width:`${p.progress}%`}} /></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeView === 'llgs' && (
          <div className="bg-white rounded-2xl p-8 shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4">LLG Performance Scorecards</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {district.llgs.map((llg, i) => {
                const llgProjectCount = allProjects.filter((p) => p.llg === llg.name).length;
                return (
                  <button key={i} onClick={() => { setSelectedLLG(llg.name); setActiveView('projects'); }} className="text-left border rounded-2xl p-5 hover:shadow-lg transition">
                    <div className="flex justify-between"><span className="font-semibold">{llg.name}</span><strong>{llg.score}%</strong></div>
                    <p className="text-sm text-gray-500 mt-2">{llgProjectCount} projects registered</p>
                    <p className="text-sm mt-2">Villages: {llg.villages.join(', ')}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeView === 'villages' && (
          <div className="bg-white rounded-2xl p-8 shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4">Village Project View</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {allVillages.filter((v) => v !== 'All').map((village) => {
                const villageProjects = allProjects.filter((p) => p.village === village);
                const averageProgress = Math.round(villageProjects.reduce((sum, p) => sum + (p.progress || 0), 0) / Math.max(villageProjects.length, 1));
                return (
                  <button key={village} onClick={() => { setSelectedVillage(village); setActiveView('projects'); }} className="text-left border rounded-2xl p-5 hover:shadow-lg transition">
                    <h3 className="font-semibold">{village}</h3>
                    <p className="text-sm text-gray-500">{villageProjects.length} projects</p>
                    <p className="text-sm mt-2">Average progress: <strong>{averageProgress}%</strong></p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeView === 'reports' && (
          <>
            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-semibold mb-4">Mobile Field Reporting Console</h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border rounded-xl p-4">GPS Auto Capture ✓</div>
                <div className="border rounded-xl p-4">Photo Verification ✓</div>
                <div className="border rounded-xl p-4">Offline Sync ✓</div>
                <div className="border rounded-xl p-4">Timestamp Validation ✓</div>
              </div>
              {mobileReports.map((r,i)=>(<div key={i} className="border rounded-xl p-4 mb-3"><strong>{r.officer}</strong><p>{r.project}</p><p>{r.update}</p><p className="text-sm text-gray-500">{r.time}</p></div>))}
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-semibold mb-4">System Audit Trail</h2>
              {auditLogs.map((log, i) => (<div key={i} className="border rounded-xl p-4 mb-3"><strong>{log.user}</strong><p>{log.action}</p><p>{log.project}</p><p className="text-sm text-gray-500">{log.time}</p></div>))}
            </div>
          </>
        )}

        {activeView === 'analytics' && (
          <>
            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-semibold mb-4">Sector Investment Analytics</h2>
              <div className="space-y-4">
                {sectorAnalytics.map((s,i)=>(
                  <div key={i} className="border rounded-xl p-4">
                    <div className="flex justify-between mb-2"><strong>{s.sector}</strong><span>{s.investment}</span></div>
                    <div className="h-3 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-700" style={{width:s.allocation}} /></div>
                    <p className="text-sm text-gray-500 mt-2">Allocation: {s.allocation} | {s.status}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-semibold mb-4">Portfolio Status Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {portfolioStatus.map((p,i)=>(
                  <div key={i} className="border rounded-xl p-4">
                    <h3 className="font-semibold">{p.status}</h3>
                    <p className="text-2xl font-bold">{p.projects}</p>
                    <p className="text-sm text-gray-500">{p.percent} of portfolio</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-semibold mb-4">AI Decision Alerts</h2>
              {aiAlerts.map((a,i)=>(<div key={i} className="border rounded-xl p-4 mb-3"><strong>{a.level}</strong><p>{a.message}</p></div>))}
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Public Transparency Portal</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-xl p-4">Approved Public Projects ✓</div>
            <div className="border rounded-xl p-4">Community Feedback Access ✓</div>
            <div className="border rounded-xl p-4">Public Progress Dashboard ✓</div>
            <div className="border rounded-xl p-4">Published Financial Summaries ✓</div>
            <div className="border rounded-xl p-4">Ward-Level Transparency ✓</div>
            <div className="border rounded-xl p-4">Public Complaint Tracking ✓</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Live GIS Project Map</h2>
          <div className="h-80 bg-slate-100 rounded-xl p-6 relative overflow-hidden">
            {projects.map((p,i)=>(
              <div key={i} className="absolute bg-white border rounded-xl p-3 shadow" style={{top:`${20+i*55}px`,left:`${40+i*140}px`}}>
                <strong>{p.name}</strong><p className="text-sm">GPS: {p.lat}, {p.lng}</p><p className="text-sm">Status: {p.status}</p>
              </div>
            ))}
            <div className="absolute bottom-4 right-4 text-gray-500">Live Finschhafen GIS Layer Active</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Database & Backend Architecture</h2>
          <div className="space-y-4">
            {databaseCollections.map((db,i)=>(
              <div key={i} className="border rounded-xl p-4">
                <h3 className="font-semibold">{db.name}</h3>
                <p className="text-sm text-gray-500">{db.fields.join(' • ')}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Executive Presentation Mode</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {presentationSlides.map((slide,i)=>(
              <div key={i} className="border rounded-2xl p-5 bg-slate-50 hover:bg-slate-100 transition">
                <strong>Slide {i+1}</strong>
                <p className="text-sm text-gray-600 mt-1">{slide}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow">
          <h2 className="text-2xl font-semibold mb-4">Secure Role-Based Access Matrix</h2>
          <div className="space-y-4">
            {userRoles.map((u, i) => (
              <div key={i} className="border rounded-xl p-4 flex flex-col md:flex-row md:justify-between gap-4 md:gap-6">
                <div><h3 className="font-semibold">{u.role}</h3><p className="text-sm text-gray-500">{u.access}</p></div>
                <p className="text-sm max-w-md">{u.permission}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
