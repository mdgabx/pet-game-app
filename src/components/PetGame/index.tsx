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
    <div>Hello world</div>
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