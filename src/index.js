import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="avatarMenor.png" alt="foto do dev" />;
}
function Intro() {
  return (
    <div className="intro">
      <h1>Alexandre de Paula</h1>
      <p>Aspirante a Game Developer, Cantor e Diretor Musical Extraordináire</p>
    </div>
  );
}
function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="React" emoji="😐" color="#2f4d8f" />
      <Skill skill="Javascript" emoji="😊" color="orange" />
      <Skill skill="Godot" emoji="😁" color="red" />
      <Skill skill="Unity" emoji="😐" color="green" />
    </div>
  );
}
function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
