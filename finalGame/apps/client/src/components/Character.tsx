import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useTRPC } from "../utils/trpc";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type CharacterStats = {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
    xp: number;
    hp: number;
    energy: number;
    level: number;
}

type CharacterProps = {
    characterId: number;
    characterName: string;
    characterDescription: string;
    characterStats: CharacterStats;
}

export default function Character({ characterId, characterName, characterDescription, characterStats }: CharacterProps) {
    const { theme } = useTheme();
    const trpc = useTRPC();
    const characterCreater = useMutation(trpc.createCharacter.mutationOptions());
    const navigate = useNavigate();  // To redirect after character creation

    const [id, setId] = useState(0);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [stats, setStats] = useState<CharacterStats>({
        strength: 8,
        dexterity: 8,
        constitution: 8,
        intelligence: 8,
        wisdom: 8,
        charisma: 8,
        xp: 0,
        hp: 100,
        energy: 100,
        level: 1,
    });

    const [STATPOINTS, setSTATPOINTS] = useState(27);

    const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
    const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
    const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

    const handleSubmit = async (event: { preventDefault: () => void }) => {
        event.preventDefault();

        try {
            // Make the character request
            await characterCreater.mutateAsync({
                id: id,
                name: name,
                description: description,
                stats: stats,
            });

            // After successful character creation, redirect to the campaign list
            navigate("/campaign_list"); // Redirect to the campaign list page
        } catch (error) {
            console.error("Error creating character:", error);
        }
    };

    return (
        <div
          className={`${containerClasses} min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}
        >
          <div
            className={`${cardClasses} rounded-lg shadow p-8 w-full max-w-md transition-colors duration-300 text-center`}
          >
            <h1 className={`text-3xl font-bold mb-6 ${textClasses}`}>
              Create Campaign
            </h1>
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset w-xs bg-base-200 border border-base-300 p-4 rounded-box">
                <legend className="fieldset-legend">Character Details</legend>
                
    
                <label className="fieldset-label">Name</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Character Name"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
    
                <label className="fieldset-label">Who are you?</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Character Description"
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <legend className="fieldset-legend">Stats</legend>
                <label className="fieldset-label">Strength</label>
                <input
                type="number"
                className="incremental"
                placeholder="Character Strength"
                id="strength"
                value={stats.strength}
                onChange={(e) => {
                    const newStrength = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newStrength - stats.strength;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, strength: newStrength });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />

                <label className="fieldset-label">Dexterity</label>
                <input
                type="number"
                className="input"
                placeholder="Character Dexterity"
                id="dexterity"
                value={stats.dexterity}
                onChange={(e) => {
                    const newDexterity = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newDexterity - stats.dexterity;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, dexterity: newDexterity });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />

                <label className="fieldset-label">Constitution</label>
                <input
                type="number"
                className="input"
                placeholder="Character Constitution"
                id="constitution"
                value={stats.constitution}
                onChange={(e) => {
                    const newConstitution = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newConstitution - stats.constitution;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, constitution: newConstitution });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />

{/* Repeat similar logic for Intelligence, Wisdom, and Charisma */}
                <label className="fieldset-label">Intelligence</label>
                <input
                type="number"
                className="input"
                placeholder="Character Intelligence"
                id="intelligence"
                value={stats.intelligence}
                onChange={(e) => {
                    const newIntelligence = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newIntelligence - stats.intelligence;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, intelligence: newIntelligence });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />
                <label className="fieldset-label">Wisdom</label>
                <input
                type="number"
                className="input"
                placeholder="Character Wisdom"
                id="wisdom"
                value={stats.wisdom}
                onChange={(e) => {
                    const newWisdom = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newWisdom - stats.wisdom;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, wisdom: newWisdom });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />
                <label className="fieldset-label">Charisma</label>
                <input
                type="number"
                className="input"
                placeholder="Character Charisma"
                id="charisma"
                value={stats.charisma}
                onChange={(e) => {
                    const newCharisma = Math.max(8, parseInt(e.target.value) || 8); // Ensure minimum value is 8
                    const pointDifference = newCharisma - stats.charisma;

                    if (STATPOINTS - pointDifference >= 0) {
                    setStats({ ...stats, charisma: newCharisma });
                    setSTATPOINTS(STATPOINTS - pointDifference);
                    }
                }}
                />
               


                {/* Submit button */}
                <button type="submit" className="btn btn-accent mt-4">
                  Create Character
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      );
    }
}
