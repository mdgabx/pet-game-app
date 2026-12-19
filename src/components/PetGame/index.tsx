import "./styles.css";
import { useState } from "react";

interface SubmitIsPetName {
    onSubmit: (isPetName: boolean) => void;
    name: string;
    onChangeName: (name: string) => void;
}

// 1st view
export const SubmitPetname = ({ onSubmit, name, onChangeName }: SubmitIsPetName) => {

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(true);
    }

    return (
        <section className="base-container info-panel">
            <form className="start-questions" onSubmit={handleFormSubmit}>
                <label htmlFor="pet-name">What is your pet's name?</label>
                <input type="text" id="pet-name" name="pet-name"
                    value={name}
                    onChange={(e) => onChangeName(e.target.value)}
                    required />
                <button type="submit" id="set-name-btn">Start Game</button>
            </form>
        </section>
    )
}

// 2nd view
export const PetStats = () => {
    return (
        <div>
            <section className="base-container game-container">
                <div className="pet-screen">
                    <div className="pet-sprite"></div>
                    <div className="pet-name"></div>
                </div>
                <div className="pet-buttons">
                    <button id="eat-action" className="pet-button pet-buttons-left">
                        EAT
                    </button>
                    <button id="play-action" className="pet-button pet-buttons-center">
                        PLAY
                    </button>
                    <button id="sleep-action" className="pet-button pet-buttons-right">
                        SLEEP
                    </button>
                </div>
            </section>
            <section  className="stats-grid">
                <div className="stat-bar stat">
                    <div className="stat-header">
                        <div className="stat-label">
                            <span className="stat-icon">🍽️</span>
                            <span className="stat-name">Hunger</span>
                        </div>
                        <span className="stat-value">100%</span>
                    </div>
                    <div className="stat-progress">
                        <div className="stat-fill low w-full"></div>
                    </div>
                </div>
                 <div className="stat-bar stat">
                     <div className="stat-header">
                        <div className="stat-label">
                            <span className="stat-icon">🍽️</span>
                            <span className="stat-name">Hunger</span>
                        </div>
                        <span className="stat-value">100%</span>
                    </div>
                    <div className="stat-progress">
                        <div className="stat-fill low w-full"></div>
                    </div>
                 </div>
                  <div className="stat-bar stat">
                     <div className="stat-header">
                        <div className="stat-label">
                            <span className="stat-icon">🍽️</span>
                            <span className="stat-name">Hunger</span>
                        </div>
                        <span className="stat-value">100%</span>
                    </div>
                    <div className="stat-progress">
                        <div className="stat-fill low w-full"></div>
                    </div>
                  </div>
            </section>
            <section className="base-container info-panel">
                <div id="hud">
                    <p id="pet-species"></p>
                    <p id="pet-fact">
                        <b>Pet Fact: </b>
                    </p>
                </div>
            </section>
        </div>

    )
}

const PetGame = () => {
    const [isPetnamed, setIsPetnamed] = useState<boolean>(false);
    const [petName, setPetName] = useState<string>("");

    return (
        <div className="container">
            <header>
                <h1>Digital Pet Game</h1>
                <p>Take care of your virtual companion!</p>
            </header>
            {
                !isPetnamed ? (
                    <SubmitPetname
                        onSubmit={setIsPetnamed}
                        name={petName}
                        onChangeName={setPetName}
                    />
                ) : (
                    <PetStats />
                )
            }
        </div>
    )
}

export default PetGame;