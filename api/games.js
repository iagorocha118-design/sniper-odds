export default async function handler(req, res) {
  const games = [
    {
      league:"ESPANHA: TERCERA RFEF - GRUPO 13",
      home:"Molinense",
      away:"UCAM Murcia B",
      time:"Sem hora",
      source:"API",
      leagueType:"small",
      oddHome:2.70,
      oddAway:2.49,
      gfHome:40,
      gaHome:29,
      gfAway:44,
      gaAway:30
    },
    {
      league:"ESPANHA: TERCERA RFEF - GRUPO 11",
      home:"Son Cladera",
      away:"Collerense",
      time:"Sem hora",
      source:"API",
      leagueType:"small",
      oddHome:2.64,
      oddAway:2.58,
      gfHome:34,
      gaHome:50,
      gfAway:33,
      gaAway:55
    },
    {
      league:"ARGENTINA: REGIONAL",
      home:"Time A",
      away:"Time B",
      time:"Sem hora",
      source:"API",
      leagueType:"small",
      oddHome:3.25,
      oddAway:2.95,
      gfHome:39,
      gaHome:31,
      gfAway:41,
      gaAway:29
    },
    {
      league:"FRANÇA: LIGUE 1",
      home:"PSG",
      away:"Toulouse",
      time:"Sem hora",
      source:"API",
      leagueType:"big",
      oddHome:1.30,
      oddAway:8.00,
      gfHome:70,
      gaHome:18,
      gfAway:28,
      gaAway:37
    }
  ];

  res.status(200).json({
    source: "API corrigida",
    notice: "Zip corrigido para abrir no Vercel com sua base integrada + odd escondida.",
    games
  });
}
