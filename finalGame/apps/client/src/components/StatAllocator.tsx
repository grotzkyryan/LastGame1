import { DiceIcon } from "./DiceIcon";
import { useTheme } from "../ThemeContext";
import { JSX } from "react";

type StatState = {
    hp: number,
    xp: number,
    level: number,
    strength: number,
    dexterity: number,
    constitution: number,
    intelligence: number,
    wisdom: number,
    charisma: number
}

interface statProps {
    statName: string,
    stats: StatState,
    setStats: Function,
    STATPOINTS: number,
    setSTATPOINTS: Function,
    diceColor: string
}

export default function StatAllocator (props: statProps): JSX.Element {
    const { theme } = useTheme();

    const labelClasses = `${theme === "light" ? "text-gray-700" : "text-gray-200"} font-[cursive]`;
    const statButtonClasses = `flex items-center justify-center w-8 h-8 rounded-full transition-colors ${theme === "light" ? "bg-yellow-200 hover:bg-yellow-300 text-gray-800" : "bg-yellow-800 hover:bg-yellow-700 text-white"} shadow-md`;
    let currentStat = 0;

    // This is wierd, but I'm using the statName string to know which stat in the `stats` state to change
    switch (props.statName) {
        case "strength":
          currentStat = props.stats.strength;
          break;
        case "dexterity":
          currentStat = props.stats.dexterity;
          break;
        case "constitution":
          currentStat = props.stats.constitution;
          break;
        case "intelligence":
          currentStat = props.stats.intelligence;
          break;
        case "wisdom":
          currentStat = props.stats.wisdom;
          break;
        case "charisma":
          currentStat = props.stats.charisma;
          break;
        default:
          console.error(`Unknown stat: ${props.statName}`);
    }

    return (
    <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
            <label className={`${labelClasses} text-lg`}>{props.statName.charAt(0).toUpperCase() + props.statName.slice(1)}</label>
            <div className="text-xs font-[cursive] text-gray-500">d20</div>
        </div>
        <div className="flex items-center">
            <button 
                type="button"
                className={statButtonClasses}
                onClick={() => {
                if (currentStat > 8) {
                    const newValue = currentStat - 1;
                    props.setStats({ ...props.stats, [props.statName]: newValue });
                    props.setSTATPOINTS(props.STATPOINTS + 1);
                }
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
            </button>
            <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color={props.diceColor} size="w-10 h-10" />
                </span>
                <div className="text-center">{currentStat}</div>
            </div>
            <button 
                type="button"
                className={statButtonClasses}
                onClick={() => {
                if (props.STATPOINTS > 0) {
                    const newValue = currentStat + 1;
                    props.setStats({ ...props.stats, [props.statName]: newValue });
                    props.setSTATPOINTS(props.STATPOINTS - 1);
                }
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    </div>
    )
}