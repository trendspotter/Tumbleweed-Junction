// Every published version of the Tumbleweed Junction map, newest last.
// Old versions are never changed (they stay as the history of the town); a new
// version gets a new entry here before `scripts/publish_tumbleweed.sh` runs.
// `data: true` = the version also shares its OpenStreetMap data (.osm.pbf, from 0.2 on).
window.TUMBLEWEED_VERSIONS = [
  {
    version: "0.1",
    date: "2026-12-22",
    title: {
      en: "The town is founded",
      cs: "Městečko je založeno",
    },
    technique: {
      en: "Terrain shading with contour lines",
      cs: "Stínování terénu s vrstevnicemi",
    },
    note: {
      en: "Main street, the railway, a lake that never dries, a spaceport in the desert and a ravine deep enough to lose a stagecoach in.",
      cs: "Hlavní ulice, železnice, jezero, které nikdy nevyschne, kosmodrom v poušti a rokle tak hluboká, že by se v ní ztratil dostavník.",
    },
  },
  {
    version: "0.2",
    date: "2026-12-24",
    data: true,
    title: {
      en: "Fore! and a slice of cherry pie",
      cs: "Fore! a kousek třešňového koláče",
    },
    technique: {
      en: "Graticule labels in the language of the map",
      cs: "Popisky zeměpisné sítě v jazyce mapy",
    },
    note: {
      en: "The golf course grew five real holes with bunkers and a cart path, the freeway became a divided interstate, traffic lights went up at the big crossroads, and out by the interchange a drive-in started serving cherry pie. Somewhere in the desert lies the first golden nugget. From now on the OpenStreetMap data of the town can be downloaded too.",
      cs: "Golfové hřiště dostalo pět skutečných jamek s bunkry a cestou pro vozíky, z dálnice je mezistátní se dvěma pásy, na velkých křižovatkách svítí semafory a u dálničního sjezdu začalo bistro podávat třešňový koláč. Někde v poušti leží první zlatá nugeta. Od teď si můžete stáhnout i data OpenStreetMap celého městečka.",
    },
  },
];
