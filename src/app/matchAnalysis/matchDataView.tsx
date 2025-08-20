import { useEffect, useState } from 'react';
import type { MatchData } from './types';

export default function MatchDataView () {
      const [data, setData] = useState<MatchData>();

  useEffect(() => {
    async function fetchMatchById(matchId:number) {
      try {
        const response = await fetch(`https://api.opendota.com/api/matches/${matchId}`);

        if(!response.ok) {
          throw new Error("Match id not valid");
        }
        const matchData = await response.json();

        await setData(matchData);
      }
      catch(error) {
        console.error(error);
      }
   }
   fetchMatchById(8419517901)
  }, []);

    console.log(data);
  if (!data){
    return 
  }

    return (
        <>
        <div className='matchCard'>
          <h1>Dota 2 Match Analysis</h1>
          <p>Match Id: {data.match_id}</p>
          <p>Match Duration: {data.duration/60}</p>
          <p>Match Dire: {data.barracks_status_dire}</p>
          <p>Match Radiant: {data.barracks_status_radiant}</p>
          <p>Who took first Tower ? {data.objectives[1].unit}</p>
        </div>
        </>
    )

}