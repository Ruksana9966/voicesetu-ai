 import React, { useState } from "react";
import {
  getOfflineResponse,
  searchNearbyPlaces,
  REGIONAL_DIALECTS,
} from "./utils/offlineAi";
import { COMMUNITY_CATEGORIES, SOS_NUMBERS } from "./data/knowledgeBase";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Students");
  const [selectedCity, setSelectedCity] = useState("Guntur");
  const [selectedDialect, setSelectedDialect] = useState("telugu-guntur");
  const [inputQuery, setInputQuery] = useState("");
  const [chatLog, setChatLog] = useState([
    {
      role: "assistant",
      text: "నమస్తే! వాయిస్ సేతు AIకి స్వాగతం. మీకు ఏ సేవ కావాలో ఎంచుకోండి లేదా అడగండి.",
    },
  ]);
  const [nearbyResults, setNearbyResults] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [textSize, setTextSize] = useState("normal");
  const [reminders, setReminders] = useState([]);
  const [customReminder, setCustomReminder] = useState("");

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = () => {
    const question = inputQuery.trim();
    if (!question) return;

    setInputQuery("");
    setChatLog((previous) => [...previous, { role: "user", text: question }]);

    setTimeout(() => {
      const response = getOfflineResponse(
        question,
        activeCategory,
        selectedDialect
      );
      setChatLog((previous) => [
        ...previous,
        { role: "assistant", text: response },
      ]);
      speakText(response);
    }, 500);
  };

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName);
    const welcomeMessage =
      "మీరు " +
      categoryName +
      " విభాగాన్ని ఎంచుకున్నారు. దీనికి సంబంధించిన సమాచారం ఇక్కడ ఉంది.";
    setChatLog((previous) => [
      ...previous,
      { role: "assistant", text: welcomeMessage },
    ]);
  };

  const handleSearchNearby = (type) => {
    const results = searchNearbyPlaces(selectedCity, type);
    setNearbyResults(results);
    const searchMessage =
      selectedCity +
      "లో మీ కోసం వెతికాను. " +
      results.length +
      " ప్రదేశాలు దొరికాయి.";
    setChatLog((previous) => [
      ...previous,
      { role: "assistant", text: searchMessage },
    ]);
  };

  const handleStartListening = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputQuery("పంటలకు తెగుళ్లు నివారణ మార్గాలు ఏమిటి?");
    }, 2000);
  };

  const addReminder = () => {
    const reminder = customReminder.trim();
    if (!reminder) return;

    setReminders((previous) => [...previous, reminder]);
    setCustomReminder("");
  };

  const installApp = () => {
    alert("Install prompt triggered! PWA is ready.");
  };

  const activeCategoryDetails = COMMUNITY_CATEGORIES.find(
    (category) => category.name === activeCategory
  );

  return (
    <div className={"app-container " + textSize}>
      <header className="app-header">
        <h1>VOICE SETU AI</h1>
        <div className="header-controls">
          <button
            type="button"
            onClick={() =>
              setTextSize((size) => (size === "normal" ? "large" : "normal"))
            }
          >
            {textSize === "normal" ? "Large Text" : "Normal Text"}
          </button>
          <button type="button" className="install-btn" onClick={installApp}>
            Install App
          </button>
        </div>
      </header>

      <section className="controls-bar">
        <div>
          <label>నగరం/ప్రాంతం: </label>
          <select
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value)}
          >
            {[
              "Guntur",
              "Rajahmundry",
              "Nellore",
              "Kurnool",
              "Patna",
              "Amritsar",
              "Bhubaneswar",
            ].map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>మాండలికం (Dialect): </label>
          <select
            value={selectedDialect}
            onChange={(event) => setSelectedDialect(event.target.value)}
          >
            {Object.entries(REGIONAL_DIALECTS).map(([key, dialect]) => (
              <option key={key} value={key}>
                {dialect.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="sos-banner">
        <h2>🚨 24/7 అత్యవసర నంబర్లు (SOS)</h2>
        <div className="sos-grid">
          {SOS_NUMBERS.map((sos, index) => (
            <a
              key={index}
              href={"tel:" + String(sos.number).replace(/[^+\d]/g, "")}
              className="sos-card"
            >
              <span className="sos-icon">{sos.icon}</span>
              <div>
                <strong>{sos.name}</strong>
                <p>
                  {sos.number} - {sos.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <nav className="category-nav">
        {COMMUNITY_CATEGORIES.map((category) => (
          <button
            type="button"
            key={category.id}
            className={activeCategory === category.name ? "active" : ""}
            onClick={() => handleCategoryClick(category.name)}
          >
            {category.icon} {category.name}
          </button>
        ))}
      </nav>

      <main className="main-content">
        <section className="category-details">
          <h2>{activeCategoryDetails?.title}</h2>
          <p>{activeCategoryDetails?.description}</p>

          <div className="action-buttons">
            <h3>త్వరిత యాక్షన్లు:</h3>
            {activeCategoryDetails?.actions.map((action, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setInputQuery(action)}
              >
                {action}
              </button>
            ))}
          </div>

          {(activeCategory === "Medical & Map" ||
            activeCategory === "Farmers") && (
            <div className="nearby-section">
              <h3>📍 నియర్ బై సర్చ్ ({selectedCity})</h3>
              <div className="nearby-buttons">
                <button
                  type="button"
                  onClick={() => handleSearchNearby("hospital")}
                >
                  🏥 హాస్పిటల్స్
                </button>
                <button
                  type="button"
                  onClick={() => handleSearchNearby("medical")}
                >
                  💊 మెడికల్ షాపులు
                </button>
                <button
                  type="button"
                  onClick={() => handleSearchNearby("college")}
                >
                  🎓 కాలేజీలు
                </button>
              </div>
              <ul className="nearby-list">
                {nearbyResults.map((item, index) => (
                  <li key={index}>
                    <strong>{item.name}</strong> - {item.distance} | {item.status}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeCategory === "Farmers" && (
            <div className="reminder-section">
              <h3>⏰ రైతు రిమైండర్లు</h3>
              <input
                type="text"
                placeholder="ఉదా: ఉదయం 6 గంటలకు మందు కొట్టాలి"
                value={customReminder}
                onChange={(event) => setCustomReminder(event.target.value)}
              />
              <button type="button" onClick={addReminder}>
                రిమైండర్ సేవ్ చేయి
              </button>
              <ul>
                {reminders.map((reminder, index) => (
                  <li key={index}>✅ {reminder}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="chat-interface">
          <div className="chat-window">
            {chatLog.map((entry, index) => (
              <div key={index} className={"chat-bubble " + entry.role}>
                {entry.text}
              </div>
            ))}
          </div>

          <div className="input-area">
            <button
              type="button"
              className={"mic-btn " + (isListening ? "pulse" : "")}
              onClick={handleStartListening}
            >
              🎤 {isListening ? "వినబడుతోంది..." : "మాట్లాడండి"}
            </button>
            <input
              type="text"
              placeholder="మీ ప్రశ్న ఇక్కడ టైప్ చేయండి లేదా మాట్లాడండి..."
              value={inputQuery}
              onChange={(event) => setInputQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleSend()}
            />
            <button type="button" onClick={handleSend}>
              పంపు
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}