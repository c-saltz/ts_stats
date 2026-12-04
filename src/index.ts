import { CsvFileReader } from "./CsvFileReader";
import { MatchResult } from "./MatchResult";

const reader = new CsvFileReader("./football.csv");
reader.read();
const d = reader.data;

enum Col {
    HomeTeam = 1,
    AwayTeam = 2,
    MatchResult = 5
}

const manUnitedWins = d.filter((row) => {
    return (row[Col.HomeTeam] === "Man United" && row[Col.MatchResult] === MatchResult.HomeWin) || 
           (row[Col.AwayTeam] === "Man United" && row[Col.MatchResult] === MatchResult.AwayWin);
}).length;

console.log(manUnitedWins);
