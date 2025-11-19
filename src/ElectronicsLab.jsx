import React, { useState, useEffect } from 'react';
import { Zap, Battery, Lightbulb, Activity, Settings, Calculator, BookOpen, Trash2, Play, Pause } from 'lucide-react';

export default function ElectronicsLab() {
  const [activeTab, setActiveTab] = useState('simulator');
  const [circuit, setCircuit] = useState({ voltage: 12, resistance: 100, capacitance: 100, inductance: 10, frequency: 60 });
  const [results, setResults] = useState({});
  const [isSimulating, setIsSimulating] = useState(false);
  const [waveform, setWaveform] = useState([]);
  const [components, setComponents] = useState([]);
  const [ledBrightness, setLedBrightness] = useState(0);

  const componentLibrary = [
    { id: 'resistor', name: 'Resistor', icon: '⚡', color: 'bg-yellow-500', description: 'Limits current flow' },
    { id: 'capacitor', name: 'Capacitor', icon: '⚡', color: 'bg-blue-500', description: 'Stores electrical energy' },
    { id: 'inductor', name: 'Inductor', icon: '🔄', color: 'bg-purple-500', description: 'Stores energy in magnetic field' },
    { id: 'led', name: 'LED', icon: '💡', color: 'bg-red-500', description: 'Light emitting diode' },
    { id: 'transistor', name: 'Transistor', icon: '🔺', color: 'bg-green-500', description: 'Amplifies or switches signals' },
    { id: 'diode', name: 'Diode', icon: '▶', color: 'bg-orange-500', description: 'Allows current in one direction' }
  ];

  useEffect(() => { calculateCircuit(); }, [circuit]);

  useEffect(() => {
    if (isSimulating) {
      const interval = setInterval(() => { generateWaveform(); }, 100);
      return () => clearInterval(interval);
    }
  }, [isSimulating, circuit]);

  const calculateCircuit = () => {
    const { voltage, resistance, capacitance, inductance, frequency } = circuit;
    const current = voltage / resistance;
    const power = voltage * current;
    const Xc = 1 / (2 * Math.PI * frequency * (capacitance / 1000000));
    const Xl = 2 * Math.PI * frequency * (inductance / 1000);
    const impedance = Math.sqrt(Math.pow(resistance, 2) + Math.pow(Xl - Xc, 2));
    const phaseAngle = Math.atan((Xl - Xc) / resistance) * (180 / Math.PI);
    const timeConstant = resistance * (capacitance / 1000000);
    const brightness = Math.min(100, (current / 0.1) * 100);
    setLedBrightness(brightness);
    setResults({ current: current.toFixed(4), power: power.toFixed(4), Xc: Xc.toFixed(2), Xl: Xl.toFixed(2), impedance: impedance.toFixed(2), phaseAngle: phaseAngle.toFixed(2), timeConstant: (timeConstant * 1000).toFixed(4) });
  };

  const generateWaveform = () => {
    const points = [];
    const { voltage, frequency } = circuit;
    const omega = 2 * Math.PI * frequency;
    for (let t = 0; t <= 50; t++) {
      const time = t / 1000;
      const value = voltage * Math.sin(omega * time);
      points.push({ t, v: value });
    }
    setWaveform(points);
  };

  const addComponent = (component) => {
    const newComponent = { ...component, id: Date.now(), value: 100, position: components.length };
    setComponents([...components, newComponent]);
  };

  const removeComponent = (id) => { setComponents(components.filter(c => c.id !== id)); };

  const getComponentSymbol = (type) => {
    const symbols = {
      resistor: (
        <svg viewBox="0 0 100 40" className="w-full h-full"><line x1="0" y1="20" x2="20" y2="20" stroke="currentColor" strokeWidth="2"/><rect x="20" y="10" width="60" height="20" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="80" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="2"/></svg>
      ),
      capacitor: (
        <svg viewBox="0 0 100 40" className="w-full h-full"><line x1="0" y1="20" x2="45" y2="20" stroke="currentColor" strokeWidth="2"/><line x1="45" y1="5" x2="45" y2="35" stroke="currentColor" strokeWidth="3"/><line x1="55" y1="5" x2="55" y2="35" stroke="currentColor" strokeWidth="3"/><line x1="55" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="2"/></svg>
      ),
      inductor: (
        <svg viewBox="0 0 100 40" className="w-full h-full"><path d="M 0,20 Q 10,0 20,20 Q 30,40 40,20 Q 50,0 60,20 Q 70,40 80,20 L 100,20" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
      ),
      led: (
        <svg viewBox="0 0 100 40" className="w-full h-full"><line x1="0" y1="20" x2="35" y2="20" stroke="currentColor" strokeWidth="2"/><polygon points="35,10 35,30 65,20" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="65" y1="10" x2="65" y2="30" stroke="currentColor" strokeWidth="2"/><line x1="65" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="2"/></svg>
      )
    };
    return symbols[type] || symbols.resistor;
  };

  return (
    <div className="min-h-screen p-6" style={{ background: 'linear-gradient(135deg,#0b1221 0%,#2b1055 100%)', color: '#fff' }}>
      <div className="max-w-7xl mx-auto">
        <div style={{ background: 'rgba(255,255,255,0.06)', padding: 20, borderRadius: 24, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, background: '#f59e0b', filter: 'blur(20px)', opacity: 0.4 }}></div>
                <div style={{ position: 'relative', background: 'linear-gradient(90deg,#f59e0b,#fb7185)', padding: 12, borderRadius: 16 }}><Zap style={{ color: '#fff' }} /></div>
              </div>
              <div>
                <h1 style={{ fontSize: 28, margin: 0 }}>Electronics Laboratory</h1>
                <p style={{ margin: 0, color: '#a5b4fc' }}>Interactive Circuit Simulator & Analysis Tool</p>
              </div>
            </div>
            <div>
              <button onClick={() => setIsSimulating(!isSimulating)} style={{ padding: 12, borderRadius: 12, background: isSimulating ? '#ef4444' : '#10b981', color: '#fff', border: 'none' }}>{isSimulating ? <Pause /> : <Play />}</button>
            </div>
          </div>
        </div>

        {/* Tabs simplified for brevity */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[
            { id: 'simulator', name: 'Circuit Simulator' },
            { id: 'calculator', name: 'Electronics Calculator' },
            { id: 'components', name: 'Component Library' }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ flex: 1, padding: 12, borderRadius: 12, fontWeight: 700, background: activeTab === tab.id ? '#6366f1' : 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.06)' }}>{tab.name}</button>
          ))}
        </div>

        {/* Main content (only simulator shown fully) */}
        {activeTab === 'simulator' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: 16, borderRadius: 12, marginBottom: 16 }}>
                <h2 style={{ marginTop: 0 }}>Virtual Circuit Board</h2>
                <div style={{ background: 'linear-gradient(180deg,#0f1724,#071033)', padding: 24, borderRadius: 12, minHeight: 360, position: 'relative' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: '100%' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset:0, background: 'rgba(239,68,68,0.15)', filter: 'blur(12px)', borderRadius: 999 }}></div>
                        <div style={{ position: 'relative', background: 'linear-gradient(90deg,#ef4444,#ec4899)', padding: 20, borderRadius: 999 }}><Battery style={{ color: '#fff' }} /></div>
                      </div>
                      <div style={{ marginTop: 12, textAlign: 'center' }}>
                        <div style={{ fontWeight: 700, fontSize: 20 }}>{circuit.voltage}V</div>
                        <div style={{ color: '#93c5fd' }}>Power Source</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset:0, background: '#fbbf24', filter: 'blur(12px)', opacity: ledBrightness/100, borderRadius: 999 }}></div>
                        <div style={{ position: 'relative', padding: 20, borderRadius: 999, background: `rgba(251,191,36,${ledBrightness/100})` }}><Lightbulb style={{ color: '#fff' }} /></div>
                      </div>
                      <div style={{ marginTop: 12, textAlign: 'center' }}>
                        <div style={{ fontWeight: 700, fontSize: 20 }}>{ledBrightness.toFixed(0)}%</div>
                        <div style={{ color: '#93c5fd' }}>LED Brightness</div>
                      </div>
                    </div>
                  </div>

                  <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                    <line x1="30%" y1="50%" x2="70%" y2="50%" stroke="#3b82f6" strokeWidth="3" strokeDasharray="5,5" />
                  </svg>

                  <div style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
                    <div style={{ background: 'rgba(0,0,0,0.45)', padding: 12, borderRadius: 8 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, textAlign: 'center' }}>
                        <div><div style={{ color: '#fbbf24', fontWeight: 700 }}>{circuit.resistance}Ω</div><div style={{ color: '#93c5fd' }}>Resistor</div></div>
                        <div><div style={{ color: '#60a5fa', fontWeight: 700 }}>{circuit.capacitance}µF</div><div style={{ color: '#93c5fd' }}>Capacitor</div></div>
                        <div><div style={{ color: '#a78bfa', fontWeight: 700 }}>{circuit.inductance}mH</div><div style={{ color: '#93c5fd' }}>Inductor</div></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', padding: 16, borderRadius: 12 }}>
                <h3 style={{ marginTop: 0 }}>Added Components</h3>
                {components.length === 0 ? <p style={{ color: '#93c5fd' }}>No components added yet</p> : components.map(c => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, background: 'rgba(255,255,255,0.02)', borderRadius: 8, marginBottom: 8 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><div style={{ fontSize: 20 }}>{c.icon}</div><div><div style={{ fontWeight: 700 }}>{c.name}</div><div style={{ color: '#93c5fd' }}>{c.value} units</div></div></div>
                    <button onClick={() => removeComponent(c.id)} style={{ background: 'transparent', border: 'none', color: '#fb7185' }}><Trash2 /></button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: 16, borderRadius: 12, marginBottom: 16 }}>
                <h3 style={{ marginTop: 0 }}>Circuit Parameters</h3>
                <div style={{ display: 'grid', gap: 12 }}>
                  <div>
                    <label>Voltage: {circuit.voltage}V</label>
                    <input type="range" min="1" max="24" value={circuit.voltage} onChange={(e) => setCircuit({...circuit, voltage: Number(e.target.value)})} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Resistance: {circuit.resistance}Ω</label>
                    <input type="range" min="10" max="1000" value={circuit.resistance} onChange={(e) => setCircuit({...circuit, resistance: Number(e.target.value)})} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Capacitance: {circuit.capacitance}µF</label>
                    <input type="range" min="1" max="1000" value={circuit.capacitance} onChange={(e) => setCircuit({...circuit, capacitance: Number(e.target.value)})} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Inductance: {circuit.inductance}mH</label>
                    <input type="range" min="1" max="100" value={circuit.inductance} onChange={(e) => setCircuit({...circuit, inductance: Number(e.target.value)})} style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label>Frequency: {circuit.frequency}Hz</label>
                    <input type="range" min="1" max="1000" value={circuit.frequency} onChange={(e) => setCircuit({...circuit, frequency: Number(e.target.value)})} style={{ width: '100%' }} />
                  </div>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.04)', padding: 16, borderRadius: 12 }}>
                <h3 style={{ marginTop: 0 }}>Circuit Analysis</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ padding: 12, borderRadius: 8, background: 'rgba(59,130,246,0.08)' }}><div>Current (I)</div><div style={{ fontWeight: 700 }}>{results.current}A</div></div>
                  <div style={{ padding: 12, borderRadius: 8, background: 'rgba(124,58,237,0.08)' }}><div>Power (P)</div><div style={{ fontWeight: 700 }}>{results.power}W</div></div>
                  <div style={{ padding: 12, borderRadius: 8, background: 'rgba(6,182,212,0.08)' }}><div>Impedance (Z)</div><div style={{ fontWeight: 700 }}>{results.impedance}Ω</div></div>
                  <div style={{ padding: 12, borderRadius: 8, background: 'rgba(236,72,153,0.08)' }}><div>Phase Angle</div><div style={{ fontWeight: 700 }}>{results.phaseAngle}°</div></div>
                </div>
              </div>

              {isSimulating && waveform.length > 0 && (
                <div style={{ background: 'rgba(255,255,255,0.04)', padding: 16, borderRadius: 12, marginTop: 16 }}>
                  <h3 style={{ marginTop: 0 }}>AC Waveform</h3>
                  <div style={{ background: '#000', padding: 12, borderRadius: 8, height: 192 }}>
                    <svg viewBox="0 0 500 200" style={{ width: '100%', height: '100%' }}>
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#ffffff30" strokeWidth="1"/>
                      <polyline points={waveform.map(p => `${p.t * 10},${100 - p.v * 3}`).join(' ')} fill="none" stroke="#22d3ee" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer quick reference */}
        <div style={{ marginTop: 24, background: 'linear-gradient(90deg, rgba(79,70,229,0.12), rgba(236,72,153,0.08))', padding: 16, borderRadius: 12 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ fontSize: 24 }}><BookOpen /></div>
            <div>
              <h3 style={{ margin: '0 0 8px 0' }}>Quick Reference Guide</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                <div>
                  <div style={{ color: '#93c5fd' }}>Basic Laws:</div>
                  <div style={{ color: '#c7b3f0' }}>Ohm's Law: V = I × R</div>
                </div>
                <div>
                  <div style={{ color: '#93c5fd' }}>AC Circuit:</div>
                  <div style={{ color: '#c7b3f0' }}>Xc = 1/(2πfC)</div>
                </div>
                <div>
                  <div style={{ color: '#93c5fd' }}>Units:</div>
                  <div style={{ color: '#c7b3f0' }}>Voltage: Volt (V)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
