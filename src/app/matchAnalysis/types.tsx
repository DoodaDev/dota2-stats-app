export type Objectives = {
  type: string,
  unit:string,
}

export type MatchData = {
  match_id:number,
  skill?: number;
  barracks_status_dire:number,
  barracks_status_radiant:number,
  duration:number,
  objectives: Objectives[]
}
