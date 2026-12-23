import { useLocation } from 'react-router-dom';

const screens = {
  log: {
    title: "Push Day",
    kicker: "Rest 1:42",
    rows: [
      ["1", "80×8", "82.5", "8", true],
      ["2", "80×8", "82.5", "8", true],
      ["3", "80×7", "82.5", "7", false]
    ],
    footer: "PR  ·  Bench Press"
  },
  rpg: {
    title: "Level 12",
    kicker: "Daily Quest",
    body: ["Log 12 working sets", "Hit a bench PR", "Finish Push Day"],
    footer: "Hall of Fame  ·  3 medals"
  },
  tools: {
    title: "Tools",
    kicker: "Today",
    body: ["2,140 / 2,500 kcal", "Fasting 14:22", "Barcode scan · Pro"],
    footer: "Macros  ·  Fasting"
  },
  history: {
    title: "History",
    kicker: "This week",
    body: ["Push  ·  8,420 kg", "Pull  ·  7,960 kg", "Legs  ·  11,200 kg"],
    footer: "1RM  ·  Readiness"
  }
};

function Screen({ variant }) {
  const screen = screens[variant] || screens.log;

  if (variant === 'log' || !variant) {
    return (
      <div className="mock-screen">
        <div className="mock-top">
          <span>{screen.title}</span>
          <span className="mock-pill">{screen.kicker}</span>
        </div>
        <div className="mock-exercise">Bench Press</div>
        <div className="mock-table">
          <div className="mock-row head">
            <span>SET</span><span>PREV</span><span>KG</span><span>REPS</span><span>✓</span>
          </div>
          {screen.rows.map((row) => (
            <div className={`mock-row ${row[4] ? 'done' : ''}`} key={row[0]}>
              <span>{row[0]}</span>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <span>{row[3]}</span>
              <span>{row[4] ? '✓' : ''}</span>
            </div>
          ))}
        </div>
        <div className="mock-footer">{screen.footer}</div>
      </div>
    );
  }

  return (
    <div className="mock-screen">
      <div className="mock-top">
        <span>{screen.title}</span>
        <span className="mock-pill">{screen.kicker}</span>
      </div>
      <div className="mock-stack">
        {screen.body.map((line) => (
          <div className="mock-card" key={line}>{line}</div>
        ))}
      </div>
      <div className="mock-footer">{screen.footer}</div>
    </div>
  );
}

function PhoneMockup({ variant }) {
  const location = useLocation();
  const pathVariant = {
    '/': 'log',
    '/training': 'log',
    '/training/coach': 'history',
    '/profile': 'rpg',
    '/nutrition': 'tools',
    '/future': 'history'
  }[location.pathname];

  return (
    <div className="hero-image-placeholder">
      <div className="notch"></div>
      <div className="screen-container">
        <Screen variant={variant || pathVariant || 'log'} />
      </div>
    </div>
  );
}

export default PhoneMockup;
