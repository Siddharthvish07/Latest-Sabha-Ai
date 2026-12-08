function IntersectionPreview() {
  return (
    <div className="preview-shell" aria-label="Illustrative adaptive traffic control interface">
      <div className="preview-topbar">
        <div className="preview-brand"><span className="preview-brand-dot" /> ATCS <span className="preview-divider">/</span> Network overview</div>
        <span className="preview-demo-label">ILLUSTRATIVE VIEW</span>
      </div>
      <div className="preview-content">
        <div className="preview-map-wrap">
          <div className="map-label map-label-top">NORTH AVENUE</div>
          <div className="map-label map-label-side">RIVER ROAD</div>
          <svg className="intersection-map" viewBox="0 0 620 400" role="img" aria-labelledby="mapTitle mapDesc">
            <title id="mapTitle">Illustrative intersection map</title>
            <desc id="mapDesc">A four-way road intersection with a highlighted route and vehicle markers.</desc>
            <rect width="620" height="400" fill="#dce9dd" />
            <path d="M0 133h620v134H0z" fill="#52635f" />
            <path d="M243 0h134v400H243z" fill="#52635f" />
            <path d="M0 199h620M0 213h620M310 0v400M324 0v400" stroke="#c4cbc3" strokeWidth="2" strokeDasharray="15 14" opacity=".68" />
            <path d="M0 200h242v-67h68v267" fill="none" stroke="#b9f36b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <g fill="#e8eee8" stroke="#3c514c" strokeWidth="2"><rect x="74" y="168" width="45" height="20" rx="7" /><rect x="438" y="221" width="49" height="21" rx="7" /><rect x="268" y="50" width="20" height="43" rx="7" /><rect x="334" y="306" width="20" height="45" rx="7" /></g>
            <g fill="#b9f36b" stroke="#3c514c" strokeWidth="2"><rect x="160" y="222" width="47" height="20" rx="7" /><rect x="330" y="130" width="20" height="43" rx="7" /></g>
            <g fill="#f7fbf5" stroke="#28413b" strokeWidth="2"><circle cx="250" cy="123" r="7" /><circle cx="370" cy="276" r="7" /></g>
            <rect x="218" y="112" width="16" height="38" rx="8" fill="#203b35" />
            <circle cx="226" cy="122" r="4" fill="#e36f5d" /><circle cx="226" cy="132" r="4" fill="#e8c95c" /><circle cx="226" cy="142" r="4" fill="#72cf83" />
            <circle cx="226" cy="142" r="12" fill="none" stroke="#b9f36b" strokeWidth="2" opacity=".85" />
          </svg>
          <div className="map-key"><span className="route-key" /> Example coordinated route</div>
        </div>
        <aside className="preview-sidecard">
          <div className="sidecard-heading"><div><span className="eyebrow">JUNCTION SNAPSHOT</span><h3>Central Avenue</h3></div><span className="status-pill"><i /> Sample</span></div>
          <div className="phase-display"><div className="phase-light"><i /><i /><i className="is-green" /></div><div><span className="micro-label">SIGNAL PHASE</span><strong>Illustrative status</strong></div></div>
          <div className="preview-divider-line" />
          <div className="sample-bars-title"><span className="micro-label">APPROACH DEMAND</span><span className="sample-tag">SAMPLE DATA</span></div>
          <div className="sample-bars">
            <div><span>North</span><i><b style={{ width: '64%' }} /></i></div>
            <div><span>East</span><i><b style={{ width: '42%' }} /></i></div>
            <div><span>South</span><i><b style={{ width: '76%' }} /></i></div>
            <div><span>West</span><i><b style={{ width: '51%' }} /></i></div>
          </div>
          <p className="preview-disclaimer">Illustrative interface only. Displayed data is not live.</p>
        </aside>
      </div>
    </div>
  )
}

export default IntersectionPreview
