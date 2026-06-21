export const CAPTAINS: Record<string, {name: string, photo: string}> = {
  'ARG': { name: 'Lionel Messi', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/300px-Lionel_Messi_20180626.jpg' },
  'FRA': { name: 'Kylian Mbappé', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93129_%28cropped%29.jpg/300px-2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93129_%28cropped%29.jpg' },
  'BRA': { name: 'Casemiro', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Casemiro_2018_2.jpg/300px-Casemiro_2018_2.jpg' },
  'ENG': { name: 'Harry Kane', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Harry_Kane_in_2018.jpg/300px-Harry_Kane_in_2018.jpg' },
  'POR': { name: 'Cristiano Ronaldo', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg/300px-Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg' },
  'USA': { name: 'Christian Pulisic', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Christian_Pulisic_%281%29_%28cropped%29.jpg/300px-Christian_Pulisic_%281%29_%28cropped%29.jpg' },
  'MEX': { name: 'Edson Álvarez', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Edson_%C3%81lvarez.jpg/300px-Edson_%C3%81lvarez.jpg' },
  'CAN': { name: 'Alphonso Davies', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Alphonso_Davies_%28cropped%29.jpg/300px-Alphonso_Davies_%28cropped%29.jpg' },
  'GER': { name: 'İlkay Gündoğan', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/20180602_FIFA_Friendly_Match_Austria_vs._Germany_Ilkay_G%C3%BCndo%C4%9Fan_850_0691.jpg/300px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_Ilkay_G%C3%BCndo%C4%9Fan_850_0691.jpg' },
  'ESP': { name: 'Álvaro Morata', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/%C3%81lvaro_Morata_2018.jpg/300px-%C3%81lvaro_Morata_2018.jpg' },
  'ITA': { name: 'Gianluigi Donnarumma', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Gianluigi_Donnarumma_Euro_2020.jpg/300px-Gianluigi_Donnarumma_Euro_2020.jpg' },
  'NED': { name: 'Virgil van Dijk', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Virgil_van_Dijk_2019.jpg/300px-Virgil_van_Dijk_2019.jpg' },
  'BEL': { name: 'Kevin De Bruyne', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_201807091.jpg/300px-Kevin_De_Bruyne_201807091.jpg' },
  'URU': { name: 'Federico Valverde', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Federico_Valverde_2019.jpg/300px-Federico_Valverde_2019.jpg' },
  'JPN': { name: 'Wataru Endo', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Wataru_Endo_2018.jpg/300px-Wataru_Endo_2018.jpg' },
  'KOR': { name: 'Son Heung-min', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Son_Heung-min_2018.jpg/300px-Son_Heung-min_2018.jpg' },
  'SEN': { name: 'Kalidou Koulibaly', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kalidou_Koulibaly.jpg/300px-Kalidou_Koulibaly.jpg' },
  'MAR': { name: 'Romain Saïss', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Romain_Sa%C3%AFss_2018.jpg/300px-Romain_Sa%C3%AFss_2018.jpg' },
  'CRO': { name: 'Luka Modrić', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Luka_Modric_2018.jpg/300px-Luka_Modric_2018.jpg' },
  'COL': { name: 'James Rodríguez', photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/James_Rodriguez_2018.jpg/300px-James_Rodriguez_2018.jpg' }
};

export const DEFAULT_PLAYER_SILHOUETTE = 'https://upload.wikimedia.org/wikipedia/commons/1/12/User_icon_2.svg';

export const getCaptain = (tla: string) => {
  return CAPTAINS[tla] || null;
};
