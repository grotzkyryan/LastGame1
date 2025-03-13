import { useTRPC } from "../utils/trpc";

export default function StatsMenu(){

    const trpc = useTRPC();

    const getStats = (): Map<String, Number> => {
        // get stats from api, put into map to later be iterated over in react; see commented out code below for example 
        let stats = new Map();
        stats.set("Strength", 2);
        return stats
    }

    return (
        <div className="flex w-full flex-col">
            <div className="text-center text-3xl m-5">Stats</div>
            <div className="card bg-base-300 rounded-box grid h-20 place-items-center">
            {/* {getStats.forEach((value: Number, key: String) => {
                <p>{key}: {value.toString()}</p>
            })} */}
            </div>
        </div>
    )
}