import React, { useState } from 'react';

const keyframesStyle = `
@keyframes spin-pole {
  0% { background-position: 0 0; }
  100% { background-position: 0 120px; }
}
@keyframes glow-red {
  0%, 100% { box-shadow: 0 0 4px 2px rgba(192,57,43,0.3); }
  50% { box-shadow: 0 0 12px 5px rgba(192,57,43,0.8); }
}
@keyframes glow-white {
  0%, 100% { box-shadow: 0 0 4px 2px rgba(245,230,200,0.3); }
  50% { box-shadow: 0 0 12px 5px rgba(245,230,200,0.7); }
}
@keyframes glow-blue {
  0%, 100% { box-shadow: 0 0 4px 2px rgba(44,62,107,0.3); }
  50% { box-shadow: 0 0 12px 5px rgba(44,62,107,0.8); }
}
@keyframes pulse-badge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
@keyframes stripe-slide {
  0% { background-position: 0 0; }
  100% { background-position: 40px 0; }
}
@keyframes spin-mini-pole {
  0% { background-position: 0 0; }
  100% { background-position: 0 60px; }
}
body {
  margin: 0;
  padding: 0;
  background: #1a1209;
}
`;

const services = [
  { name: 'Classic Cut', price: 25 },
  { name: 'Hot Towel Shave', price: 30 },
  { name: 'Fade & Line-Up', price: 28 },
  { name: 'Beard Trim', price: 15 },
  { name: 'The Full Works', price: 50 },
  { name: "Kid's Cut", price: 18 },
];

const timeSlots = [];
for (let h = 9; h <= 17; h++) {
  for (let m = 0; m < 60; m += 30) {
    if (h === 17 && m > 30) break;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h > 12 ? h - 12 : h;
    const min = m === 0 ? '00' : '30';
    timeSlots.push(`${hour}:${min} ${ampm}`);
  }
}

function BarberPole({ style }) {
  return (
    <div style={{
      width: 40,
      height: 160,
      borderRadius: 20,
      overflow: 'hidden',
      border: '3px solid #d4a843',
      position: 'relative',
      background: '#f5e6c8',
      boxShadow: '0 0 15px rgba(212,168,67,0.3)',
      ...style,
    }}>
      <div style={{
        width: '100%',
        height: '200%',
        background: `repeating-linear-gradient(
          -45deg,
          #c0392b 0px,
          #c0392b 10px,
          #f5e6c8 10px,
          #f5e6c8 20px,
          #2c3e6b 20px,
          #2c3e6b 30px,
          #f5e6c8 30px,
          #f5e6c8 40px
        )`,
        backgroundSize: '100% 120px',
        animation: 'spin-pole 1.5s linear infinite',
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 10,
        background: '#d4a843',
        borderRadius: '17px 17px 0 0',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 10,
        background: '#d4a843',
        borderRadius: '0 0 17px 17px',
      }} />
    </div>
  );
}

function CandyCaneLights() {
  const bulbs = [];
  const count = 30;
  for (let i = 0; i < count; i++) {
    const colors = ['#c0392b', '#f5e6c8', '#2c3e6b'];
    const color = colors[i % 3];
    const animName = i % 3 === 0 ? 'glow-red' : i % 3 === 1 ? 'glow-white' : 'glow-blue';
    bulbs.push(
      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: 2,
          height: 12,
          background: '#3a2a10',
        }} />
        <div style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: color,
          animation: `${animName} ${1.5 + (i % 3) * 0.3}s ease-in-out infinite`,
          animationDelay: `${i * 0.15}s`,
        }} />
      </div>
    );
  }
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: 8,
      padding: '20px 0',
      position: 'relative',
      flexWrap: 'wrap',
    }}>
      <div style={{
        position: 'absolute',
        top: 20,
        left: 0,
        right: 0,
        height: 3,
        background: '#3a2a10',
        zIndex: 0,
      }} />
      <div style={{ display: 'flex', gap: 8, position: 'relative', zIndex: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {bulbs}
      </div>
    </div>
  );
}

function BarberChair({ label, status, statusColor }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
    }}>
      {/* Chair SVG */}
      <svg width="140" height="180" viewBox="0 0 140 180">
        {/* Base / Hydraulic */}
        <rect x="50" y="155" width="40" height="20" rx="3" fill="#555" stroke="#d4a843" strokeWidth="1.5" />
        <rect x="62" y="135" width="16" height="22" rx="2" fill="#888" stroke="#666" strokeWidth="1" />
        <ellipse cx="70" cy="177" rx="35" ry="5" fill="#444" stroke="#d4a843" strokeWidth="1" />
        {/* Seat */}
        <rect x="25" y="95" width="90" height="42" rx="8" fill="#8B1A1A" stroke="#5a1010" strokeWidth="2" />
        {/* Seat cushion lines */}
        <line x1="40" y1="100" x2="40" y2="132" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="55" y1="100" x2="55" y2="132" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="70" y1="100" x2="70" y2="132" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="85" y1="100" x2="85" y2="132" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="100" y1="100" x2="100" y2="132" stroke="#6b1414" strokeWidth="1.5" />
        {/* Back rest */}
        <rect x="30" y="30" width="80" height="68" rx="10" fill="#8B1A1A" stroke="#5a1010" strokeWidth="2" />
        {/* Back cushion lines */}
        <line x1="45" y1="38" x2="45" y2="92" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="60" y1="38" x2="60" y2="92" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="75" y1="38" x2="75" y2="92" stroke="#6b1414" strokeWidth="1.5" />
        <line x1="95" y1="38" x2="95" y2="92" stroke="#6b1414" strokeWidth="1.5" />
        {/* Headrest */}
        <rect x="45" y="10" width="50" height="25" rx="8" fill="#8B1A1A" stroke="#5a1010" strokeWidth="2" />
        {/* Armrests */}
        <rect x="5" y="80" width="25" height="12" rx="5" fill="#555" stroke="#d4a843" strokeWidth="1.5" />
        <rect x="110" y="80" width="25" height="12" rx="5" fill="#555" stroke="#d4a843" strokeWidth="1.5" />
        {/* Armrest supports */}
        <rect x="18" y="90" width="8" height="48" rx="3" fill="#666" />
        <rect x="114" y="90" width="8" height="48" rx="3" fill="#666" />
        {/* Footrest */}
        <rect x="40" y="140" width="60" height="8" rx="3" fill="#555" stroke="#d4a843" strokeWidth="1" />
        {/* Chrome details */}
        <circle cx="20" cy="86" r="3" fill="#d4a843" />
        <circle cx="120" cy="86" r="3" fill="#d4a843" />
      </svg>
      <div style={{
        fontFamily: 'Georgia, serif',
        color: '#f5e6c8',
        fontSize: 16,
        letterSpacing: 1,
      }}>{label}</div>
      <div style={{
        padding: '4px 16px',
        background: 'transparent',
        border: `2px solid ${statusColor}`,
        borderRadius: 4,
        color: statusColor,
        fontFamily: '"Courier New", monospace',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 2,
        animation: 'pulse-badge 2s ease-in-out infinite',
      }}>{status}</div>
    </div>
  );
}

function BarberCard({ name }) {
  return (
    <div style={{
      background: '#2a1f0f',
      border: '2px solid #d4a843',
      borderRadius: 10,
      padding: 24,
      width: 200,
      textAlign: 'center',
      position: 'relative',
    }}>
      {/* Avatar placeholder */}
      <div style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: '#3a2a10',
        margin: '0 auto 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid #d4a843',
        fontSize: 36,
      }}>✂️</div>
      <div style={{
        fontFamily: 'Georgia, serif',
        color: '#f5e6c8',
        fontSize: 20,
        filter: 'blur(6px)',
        userSelect: 'none',
        marginBottom: 8,
      }}>{name}</div>
      <div style={{
        fontFamily: '"Courier New", monospace',
        color: '#888',
        fontSize: 13,
      }}>Master Barber</div>
      <div style={{
        position: 'absolute',
        top: 8,
        right: 8,
        background: '#c0392b',
        color: '#f5e6c8',
        fontFamily: '"Courier New", monospace',
        fontSize: 10,
        padding: '3px 8px',
        borderRadius: 4,
        fontWeight: 'bold',
      }}>🔒 Trial Mode</div>
    </div>
  );
}

function MiniBarberPole() {
  return (
    <div style={{
      display: 'inline-block',
      width: 16,
      height: 40,
      borderRadius: 8,
      overflow: 'hidden',
      border: '2px solid #d4a843',
      position: 'relative',
      verticalAlign: 'middle',
      marginLeft: 8,
    }}>
      <div style={{
        width: '100%',
        height: '200%',
        background: `repeating-linear-gradient(
          -45deg,
          #c0392b 0px,
          #c0392b 4px,
          #f5e6c8 4px,
          #f5e6c8 8px,
          #2c3e6b 8px,
          #2c3e6b 12px,
          #f5e6c8 12px,
          #f5e6c8 16px
        )`,
        backgroundSize: '100% 60px',
        animation: 'spin-mini-pole 1.5s linear infinite',
      }} />
    </div>
  );
}

export default function App() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', time: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^[\d\s\-().+]{7,}$/.test(form.phone.trim())) errs.phone = 'Enter a valid phone number';
    if (!form.service) errs.service = 'Select a service';
    if (!form.date) errs.date = 'Select a date';
    if (!form.time) errs.time = 'Select a time slot';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    setForm({ name: '', phone: '', service: '', date: '', time: '' });
    setErrors({});
    setSubmitted(false);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    background: '#1a1209',
    border: '2px solid #3a2a10',
    borderRadius: 4,
    color: '#f5e6c8',
    fontFamily: '"Courier New", monospace',
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
  };

  const labelStyle = {
    fontFamily: '"Courier New", monospace',
    color: '#d4a843',
    fontSize: 13,
    marginBottom: 4,
    display: 'block',
  };

  const errorStyle = {
    color: '#c0392b',
    fontFamily: '"Courier New", monospace',
    fontSize: 11,
    marginTop: 3,
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1a1209',
      color: '#f5e6c8',
      fontFamily: '"Courier New", monospace',
    }}>
      <style>{keyframesStyle}</style>

      {/* Trial Banner */}
      <div style={{
        background: `repeating-linear-gradient(
          45deg,
          #c0392b 0px,
          #c0392b 20px,
          #f5e6c8 20px,
          #f5e6c8 40px
        )`,
        backgroundSize: '40px 40px',
        animation: 'stripe-slide 1s linear infinite',
        padding: '10px 0',
        textAlign: 'center',
        position: 'relative',
      }}>
        <span style={{
          background: '#1a1209',
          color: '#f5e6c8',
          padding: '6px 24px',
          fontFamily: '"Courier New", monospace',
          fontSize: 14,
          fontWeight: 'bold',
          letterSpacing: 2,
          border: '2px solid #d4a843',
        }}>
          ★ TRIAL VERSION — BARBER NAMES HIDDEN ★
        </span>
      </div>

      {/* Header */}
      <header style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
        gap: 40,
        flexWrap: 'wrap',
      }}>
        <BarberPole />
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: 'Georgia, serif',
            fontSize: 14,
            color: '#d4a843',
            letterSpacing: 6,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}>~ Welcome to ~</div>
          <h1 style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(28px, 5vw, 52px)',
            color: '#f5e6c8',
            margin: '0 0 8px',
            textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
            letterSpacing: 3,
          }}>Gentleman's Barbershop</h1>
          <div style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 15,
            color: '#d4a843',
            letterSpacing: 4,
          }}>— Est. 1957 —</div>
          <div style={{
            width: 120,
            height: 2,
            background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
            margin: '16px auto 0',
          }} />
        </div>
        <BarberPole />
      </header>

      <CandyCaneLights />

      {/* Our Chairs Section */}
      <section style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 32,
          color: '#f5e6c8',
          marginBottom: 8,
        }}>The Shop</h2>
        <div style={{
          width: 80,
          height: 2,
          background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
          margin: '0 auto 30px',
        }} />
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 40,
          flexWrap: 'wrap',
        }}>
          <BarberChair label="Chair 1" status="OPEN" statusColor="#27ae60" />
          <BarberChair label="Chair 2" status="OCCUPIED" statusColor="#c0392b" />
          <BarberChair label="Chair 3" status="RESERVED" statusColor="#d4a843" />
        </div>
      </section>

      <CandyCaneLights />

      {/* Services & Pricing */}
      <section style={{ padding: '40px 20px', maxWidth: 600, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 32,
          color: '#f5e6c8',
          textAlign: 'center',
          marginBottom: 8,
        }}>Services & Pricing</h2>
        <div style={{
          width: 80,
          height: 2,
          background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
          margin: '0 auto 30px',
        }} />
        {services.map((s, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 0',
            borderBottom: i < services.length - 1 ? '1px dashed #3a2a10' : 'none',
          }}>
            <span style={{
              fontFamily: 'Georgia, serif',
              fontSize: 18,
              color: '#f5e6c8',
            }}>{s.name}</span>
            <span style={{
              fontFamily: '"Courier New", monospace',
              fontSize: 18,
              color: '#d4a843',
              fontWeight: 'bold',
            }}>${s.price}</span>
          </div>
        ))}
      </section>

      <CandyCaneLights />

      {/* Appointment Booking */}
      <section style={{ padding: '40px 20px', maxWidth: 500, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 32,
          color: '#f5e6c8',
          textAlign: 'center',
          marginBottom: 8,
        }}>Book an Appointment</h2>
        <div style={{
          width: 80,
          height: 2,
          background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
          margin: '0 auto 30px',
        }} />

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{
            background: '#2a1f0f',
            border: '2px solid #3a2a10',
            borderRadius: 8,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}>
            <div>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Your full name"
                style={inputStyle}
              />
              {errors.name && <div style={errorStyle}>{errors.name}</div>}
            </div>
            <div>
              <label style={labelStyle}>Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={handleChange('phone')}
                placeholder="(555) 123-4567"
                style={inputStyle}
              />
              {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
            </div>
            <div>
              <label style={labelStyle}>Service</label>
              <select
                value={form.service}
                onChange={handleChange('service')}
                style={{ ...inputStyle, cursor: 'pointer' }}
              >
                <option value="">— Select a service —</option>
                {services.map((s, i) => (
                  <option key={i} value={s.name}>{s.name} — ${s.price}</option>
                ))}
              </select>
              {errors.service && <div style={errorStyle}>{errors.service}</div>}
            </div>
            <div>
              <label style={labelStyle}>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={handleChange('date')}
                style={inputStyle}
              />
              {errors.date && <div style={errorStyle}>{errors.date}</div>}
            </div>
            <div>
              <label style={labelStyle}>Time Slot</label>
              <select
                value={form.time}
                onChange={handleChange('time')}
                style={{ ...inputStyle, cursor: 'pointer' }}
              >
                <option value="">— Select a time —</option>
                {timeSlots.map((t, i) => (
                  <option key={i} value={t}>{t}</option>
                ))}
              </select>
              {errors.time && <div style={errorStyle}>{errors.time}</div>}
            </div>
            <button type="submit" style={{
              background: '#d4a843',
              color: '#1a1209',
              border: 'none',
              borderRadius: 4,
              padding: '14px 24px',
              fontFamily: 'Georgia, serif',
              fontSize: 18,
              fontWeight: 'bold',
              cursor: 'pointer',
              letterSpacing: 2,
              marginTop: 8,
              transition: 'background 0.2s',
            }}>
              BOOK APPOINTMENT
            </button>
          </form>
        ) : (
          <div style={{
            background: '#2a1f0f',
            border: '2px solid #27ae60',
            borderRadius: 8,
            padding: 30,
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
            <h3 style={{
              fontFamily: 'Georgia, serif',
              fontSize: 24,
              color: '#27ae60',
              marginBottom: 16,
              marginTop: 0,
            }}>Appointment Confirmed!</h3>
            <div style={{
              fontFamily: '"Courier New", monospace',
              color: '#f5e6c8',
              fontSize: 14,
              lineHeight: 2,
              textAlign: 'left',
              maxWidth: 280,
              margin: '0 auto',
            }}>
              <div><strong style={{ color: '#d4a843' }}>Name:</strong> {form.name}</div>
              <div><strong style={{ color: '#d4a843' }}>Phone:</strong> {form.phone}</div>
              <div><strong style={{ color: '#d4a843' }}>Service:</strong> {form.service}</div>
              <div><strong style={{ color: '#d4a843' }}>Date:</strong> {form.date}</div>
              <div><strong style={{ color: '#d4a843' }}>Time:</strong> {form.time}</div>
            </div>
            <button onClick={reset} style={{
              background: 'transparent',
              color: '#d4a843',
              border: '2px solid #d4a843',
              borderRadius: 4,
              padding: '10px 24px',
              fontFamily: 'Georgia, serif',
              fontSize: 16,
              cursor: 'pointer',
              letterSpacing: 2,
              marginTop: 24,
            }}>
              BOOK ANOTHER
            </button>
          </div>
        )}
      </section>

      <CandyCaneLights />

      {/* Barber Cards */}
      <section style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 32,
          color: '#f5e6c8',
          marginBottom: 8,
        }}>Our Barbers</h2>
        <div style={{
          width: 80,
          height: 2,
          background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
          margin: '0 auto 30px',
        }} />
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 30,
          flexWrap: 'wrap',
        }}>
          <BarberCard name="Vincent Romano" />
          <BarberCard name="Albert Jenkins" />
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '2px solid #3a2a10',
        padding: '40px 20px',
        textAlign: 'center',
        marginTop: 40,
      }}>
        <div style={{
          fontFamily: 'Georgia, serif',
          fontSize: 22,
          color: '#f5e6c8',
          marginBottom: 4,
        }}>
          Gentleman's Barbershop
          <MiniBarberPole />
        </div>
        <div style={{
          width: 60,
          height: 2,
          background: 'linear-gradient(to right, transparent, #d4a843, transparent)',
          margin: '12px auto',
        }} />
        <div style={{
          fontFamily: '"Courier New", monospace',
          color: '#888',
          fontSize: 13,
          lineHeight: 2,
        }}>
          <div>123 Main Street, Anytown, USA</div>
          <div style={{ color: '#d4a843' }}>Hours: Tue – Sat, 9:00 AM – 6:00 PM</div>
          <div>Closed Sunday & Monday</div>
        </div>
        <div style={{
          fontFamily: '"Courier New", monospace',
          color: '#3a2a10',
          fontSize: 11,
          marginTop: 20,
        }}>
          © 1957–2026 Gentleman's Barbershop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
