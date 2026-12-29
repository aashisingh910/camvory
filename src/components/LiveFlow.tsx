import { Camera, ChartNoAxesCombined, ScanLine } from "lucide-react";

export function LiveFlow() {
  return (
    <div className="flow-wrap">
      <div className="flow-pipe" aria-label="How camera feeds become clearer decisions">
        <div className="flow-node">
          <span className="flow-icon flow-cam"><Camera size={22} /><i className="flow-scan" /></span>
          <strong>Camera feeds</strong>
          <small>Your existing CCTV</small>
        </div>
        <div className="flow-link-wrap"><span className="flow-step">Stream frames</span><div className="flow-link" aria-hidden="true"><i /><i /><i /></div><span className="flow-step flow-step-sub">Existing feeds in</span></div>
        <div className="flow-node flow-core">
          <span className="flow-icon"><ScanLine size={22} /></span>
          <strong>CAMVORY AI</strong>
          <small>Computer vision layer</small>
        </div>
        <div className="flow-link-wrap"><span className="flow-step">Detect · Track · Count</span><div className="flow-link" aria-hidden="true"><i /><i /><i /></div><span className="flow-step flow-step-sub">Anonymous counts out</span></div>
        <div className="flow-node">
          <span className="flow-icon"><ChartNoAxesCombined size={22} /></span>
          <strong>Clearer decisions</strong>
          <small>Counts · flow · dwell · queues</small>
        </div>
      </div>
    </div>
  );
}
