import { MatchResult } from "./MatchResult";
import { dateStringToDate } from "./utils";
import { readFileSync } from "fs";

// type alias for a row in the CSV file
type CsvRow = [string, string, string, string, string, string, string];
type MatchData = [Date, string, string, number, number, MatchResult, string];

const isCompleteRow = (row: string[]): row is CsvRow => row.length >= 7;

export class CsvFileReader {
    data: MatchData[] = [];

    constructor(public filename: string) {}

    read(): void {
        this.data = readFileSync(this.filename, "utf-8")
            .split("\n")
            .filter((line: string): boolean => line.trim() !== "") // drop empty line (last line)
            .map((row: string): string[] => row.split(","))
            .map((row: string[]): MatchData => {
                if (!isCompleteRow(row)) {
                    throw new Error(`Incomplete row: ${row}`);
                }
                const [date, homeTeam, awayTeam, scoreHome, scoreAway, matchResult, referee] = row;
                return [
                    dateStringToDate(date),
                    homeTeam,
                    awayTeam,
                    parseInt(scoreHome),
                    parseInt(scoreAway),
                    matchResult as MatchResult,
                    referee
                ];
            });
    }
}