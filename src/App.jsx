export default function FinTrackPrototype() {
  const databaseCollections = [
    { name:'Projects', fields:['Project ID','Project Name','Sector','LLG','Ward','Budget','Progress','Status','GPS Coordinates','Contractor','Timeline','Risk Rating'] },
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
    { id:'FDDA-001', name:'Braun Level 4 Hospital', sector:'Health', llg:'Kotte LLG', budget:'TBD', status:'Planning', priority:'Tier 1' },
    { id:'FDDA-002', name:'Rural Lockup Construction', sector:'Justice', llg:'Burum LLG', budget:'K10,000,000', status:'Procurement', priority:'Tier 1' },
    { id:'FDDA-003', name:'Kanengko – Gunuo Road', sector:'Roads & Transport', llg:'Burum LLG', budget:'K9,800,000', status:'Planning', priority:'Tier 1' },
    { id:'FDDA-004', name:'Tigedu – Oligadu Road', sector:'Roads & Transport', llg:'Yabim LLG', budget:'K4,800,000', status:'Planning', priority:'Tier 2' },
  ];

  const district = {
    name: 'Finschhafen District',
    province: 'Morobe Province',
    totalBudget: 'K66,122,850',
    spent: 'K5,200,000',
    delayedProjects: 2,
    completionRate: '58%',
    llgs: [
      { name: 'Burum LLG', score: 78 },
      { name: 'Yabim LLG', score: 74 },
      { name: 'Kotte LLG', score: 86 },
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
    { id: 'FIN-000', name: 'District HQ Redevelopment', ward: 'Gagidu', llg: 'Kotte LLG', contractor: 'Easy Finance Limited', budget: 'K1,900,000', progress: 85, completion: 'Aug 2026', status: 'Green', lat: -6.601, lng: 147.868 },
    { id: 'FIN-001', name: 'Gagidu Health Post', ward: 'Gagidu', llg: 'Kotte LLG', contractor: 'NSK Building & Civil Construction Limited', budget: 'K2,400,000', progress: 45, completion: 'Oct 2026', status: 'Yellow', lat: -6.598, lng: 147.872 },
    { id: 'FIN-002', name: 'Burum Road Upgrade', ward: 'Wasu', llg: 'Burum LLG', contractor: 'Naia Services Limited', budget: 'K5,800,000', progress: 72, completion: 'Dec 2026', status: 'Green', lat: -6.230, lng: 147.015 }
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">FinTrack</h1>
        <p className="text-lg text-gray-600 mb-8">Phase 10 — Final Presentation Mode & Public Transparency Portal</p>

        <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-3xl p-10 shadow-2xl mb-8">
          <h2 className="text-5xl font-bold mb-4">FinTrack Executive Command Centre</h2>
          <p className="text-lg opacity-90 max-w-3xl">
            Finschhafen District Digital Infrastructure Monitoring & Accountability Platform
          </p>
          <div className="mt-6 grid grid-cols-4 gap-4">
            {transparencyMetrics.map((t,i)=>(
              <div key={i} className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <p className="text-sm opacity-80">{t.label}</p>
                <strong className="text-2xl">{t.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {executiveMetrics.map((m,i)=>(
            <div key={i} className="bg-white rounded-2xl p-6 shadow">
              <p className="text-sm text-gray-500">{m.label}</p>
              <strong className="text-2xl">{m.value}</strong>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Executive Presentation Mode</h2>
          <div className="grid grid-cols-2 gap-4">
            {presentationSlides.map((slide,i)=>(
              <div key={i} className="border rounded-2xl p-5 bg-slate-50 hover:bg-slate-100 transition">
                <strong>Slide {i+1}</strong>
                <p className="text-sm text-gray-600 mt-1">{slide}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Public Transparency Portal</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="border rounded-xl p-4">Approved Public Projects ✓</div>
            <div className="border rounded-xl p-4">Community Feedback Access ✓</div>
            <div className="border rounded-xl p-4">Public Progress Dashboard ✓</div>
            <div className="border rounded-xl p-4">Published Financial Summaries ✓</div>
            <div className="border rounded-xl p-4">Ward-Level Transparency ✓</div>
            <div className="border rounded-xl p-4">Public Complaint Tracking ✓</div>
          </div>
        </div>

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
          <div className="grid grid-cols-3 gap-4">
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
          <h2 className="text-2xl font-semibold mb-4">Phase 8 — Database & Backend Architecture</h2>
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
          <h2 className="text-2xl font-semibold mb-4">FDDA Masterplan Project Register</h2>
          <div className="space-y-4">
            {masterplanProjects.map((p,i)=>(
              <div key={i} className="border rounded-xl p-4">
                <h3 className="font-semibold">{p.id} — {p.name}</h3>
                <p>{p.sector} | {p.llg}</p>
                <p>Budget: {p.budget}</p>
                <p>Status: {p.status}</p>
                <p>Priority: {p.priority}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Secure Role-Based Access Matrix</h2>
          <div className="space-y-4">
            {userRoles.map((u, i) => (
              <div key={i} className="border rounded-xl p-4 flex justify-between gap-6">
                <div><h3 className="font-semibold">{u.role}</h3><p className="text-sm text-gray-500">{u.access}</p></div>
                <p className="text-sm max-w-md">{u.permission}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Security Controls</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="border rounded-xl p-4">Password Login ✓</div>
            <div className="border rounded-xl p-4">Two-Factor Authentication ✓</div>
            <div className="border rounded-xl p-4">Role Permissions ✓</div>
            <div className="border rounded-xl p-4">Audit Trail ✓</div>
            <div className="border rounded-xl p-4">Encrypted Project Data ✓</div>
            <div className="border rounded-xl p-4">Public View Restrictions ✓</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">System Audit Trail</h2>
          {auditLogs.map((log, i) => (<div key={i} className="border rounded-xl p-4 mb-3"><strong>{log.user}</strong><p>{log.action}</p><p>{log.project}</p><p className="text-sm text-gray-500">{log.time}</p></div>))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">LLG Performance Scorecards</h2>
          {district.llgs.map((llg, i) => (<div key={i} className="border rounded-xl p-4 mb-3 flex justify-between"><span>{llg.name}</span><strong>{llg.score}%</strong></div>))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Live GIS Project Map</h2>
          <div className="h-80 bg-slate-100 rounded-xl p-6 relative overflow-hidden">
            {projects.map((p,i)=>(
              <div key={i} className="absolute bg-white border rounded-xl p-3 shadow" style={{top:`${20+i*80}px`,left:`${100+i*180}px`}}>
                <strong>{p.name}</strong><p className="text-sm">GPS: {p.lat}, {p.lng}</p><p className="text-sm">Status: {p.status}</p>
              </div>
            ))}
            <div className="absolute bottom-4 right-4 text-gray-500">Live Finschhafen GIS Layer Active</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">Mobile Field Reporting Console</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="border rounded-xl p-4">GPS Auto Capture ✓</div><div className="border rounded-xl p-4">Photo Verification ✓</div><div className="border rounded-xl p-4">Offline Sync ✓</div><div className="border rounded-xl p-4">Timestamp Validation ✓</div>
          </div>
          {mobileReports.map((r,i)=>(<div key={i} className="border rounded-xl p-4 mb-3"><strong>{r.officer}</strong><p>{r.project}</p><p>{r.update}</p><p className="text-sm text-gray-500">{r.time}</p></div>))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow mb-8">
          <h2 className="text-2xl font-semibold mb-4">AI Decision Alerts</h2>
          {aiAlerts.map((a,i)=>(<div key={i} className="border rounded-xl p-4 mb-3"><strong>{a.level}</strong><p>{a.message}</p></div>))}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow">
          <h2 className="text-2xl font-semibold mb-4">Executive Project Drilldown</h2>
          <div className="space-y-4">
            {projects.map((p, i) => (<div key={i} className="border rounded-xl p-4"><h3 className="font-semibold">{p.id} — {p.name}</h3><p>{p.llg} | Ward: {p.ward}</p><p>Contractor: {p.contractor}</p><p>Budget: {p.budget}</p><p>Progress: {p.progress}%</p><p>Completion: {p.completion}</p><p>Status: {p.status}</p></div>))}
          </div>
        </div>
      </div>
    </div>
  );
}
