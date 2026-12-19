const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const axios = require("axios");

const manifest = {
  id: "com.falcon.addon",
  version: "1.5.0",
  name: "Falcon",
  description: "Free public domain movies and classics from the Internet Archive",
  logo: "https://raw.githubusercontent.com/sexytrevor78-art/https-falcon.xyz-8080/main/logo.png",
  background: "https://raw.githubusercontent.com/sexytrevor78-art/https-falcon.xyz-8080/main/background.png",
  resources: ["catalog", "meta", "stream"],
  types: ["movie", "series"],
  catalogs: [
    {
      type: "movie",
      id: "falcon-public-domain",
      name: "Falcon – Free Movies",
      extra: [
        { name: "search", isRequired: false },
        { name: "skip", isRequired: false }
      ]
    },
    {
      type: "movie",
      id: "falcon-classics-80s90s",
      name: "Falcon – 80s & 90s Classics",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-classics-2000s",
      name: "Falcon – 2000s Classics",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-horror",
      name: "Falcon – Horror",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "series",
      id: "falcon-series-80s90s",
      name: "Falcon – Classic TV Shows",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "series",
      id: "falcon-drama",
      name: "Falcon – Drama",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "series",
      id: "falcon-comedy",
      name: "Falcon – Comedy",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-best-picture",
      name: "Falcon – Best Picture Winners",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "series",
      id: "falcon-award-drama",
      name: "Falcon – Award-Winning Drama",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-scifi",
      name: "Falcon – Sci-Fi & Space",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-action-thriller",
      name: "Falcon – Action & Thriller",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-animated-family",
      name: "Falcon – Animated & Family",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-romance",
      name: "Falcon – Romance & Rom-Coms",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-crime-gangster",
      name: "Falcon – Crime & Gangster",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-western",
      name: "Falcon – Western",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-superhero",
      name: "Falcon – Superhero",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-documentaries",
      name: "Falcon – Documentaries",
      extra: [{ name: "skip", isRequired: false }]
    }
,
    {
      type: "movie",
      id: "falcon-top-rated",
      name: "Falcon – Top Rated Movies",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-best-directors",
      name: "Falcon – Best Directors",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "movie",
      id: "falcon-twist-endings",
      name: "Falcon – Top Rated Twist Endings",
      extra: [{ name: "skip", isRequired: false }]
    }
,
    {
      type: "movie",
      id: "falcon-marvel",
      name: "Falcon – Marvel Movies (MCU)",
      extra: [{ name: "skip", isRequired: false }]
    },
    {
      type: "series",
      id: "falcon-top-rated-tv",
      name: "Falcon – Top Rated US TV Shows",
      extra: [{ name: "skip", isRequired: false }]
    }
,
    {
      type: "movie",
      id: "falcon-bond",
      name: "Falcon – James Bond Films",
      extra: [{ name: "skip", isRequired: false }]
    }
  ],
  idPrefixes: ["falcon:", "tt"]
};

// ── CLASSIC CONTENT LISTS ─────────────────────────────────────────────

const classics80s90s = [
  { id: "tt0088763", name: "Back to the Future", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0088763/img" },
  { id: "tt0088247", name: "The Terminator", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0088247/img" },
  { id: "tt0087332", name: "Ghostbusters", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0087332/img" },
  { id: "tt0086960", name: "Beverly Hills Cop", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086960/img" },
  { id: "tt0091042", name: "Ferris Bueller's Day Off", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0091042/img" },
  { id: "tt0095016", name: "Die Hard", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0095016/img" },
  { id: "tt0094721", name: "Beetlejuice", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0094721/img" },
  { id: "tt0088847", name: "The Breakfast Club", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0088847/img" },
  { id: "tt0093773", name: "Predator", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093773/img" },
  { id: "tt0093870", name: "RoboCop", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093870/img" },
  { id: "tt0094898", name: "Coming to America", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0094898/img" },
  { id: "tt0092099", name: "Top Gun", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0092099/img" },
  { id: "tt0091763", name: "Platoon", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0091763/img" },
  { id: "tt0093058", name: "Full Metal Jacket", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093058/img" },
  { id: "tt0093779", name: "The Princess Bride", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093779/img" },
  { id: "tt0089218", name: "The Goonies", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0089218/img" },
  { id: "tt0087538", name: "Gremlins", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0087538/img" },
  { id: "tt0082971", name: "Raiders of the Lost Ark", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082971/img" },
  { id: "tt0099685", name: "Goodfellas", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0099685/img" },
  { id: "tt0096895", name: "Home Alone", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0096895/img" },
  { id: "tt0107290", name: "Jurassic Park", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0107290/img" },
  { id: "tt0110912", name: "Pulp Fiction", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110912/img" },
  { id: "tt0111161", name: "The Shawshank Redemption", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0111161/img" },
  { id: "tt0109830", name: "Forrest Gump", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0109830/img" },
  { id: "tt0101414", name: "The Silence of the Lambs", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0101414/img" },
  { id: "tt0111257", name: "Speed", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0111257/img" },
  { id: "tt0102685", name: "Point Break", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0102685/img" },
  { id: "tt0112573", name: "Braveheart", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112573/img" },
  { id: "tt0114369", name: "Se7en", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114369/img" },
  { id: "tt0133093", name: "The Matrix", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0133093/img" },
  { id: "tt0169547", name: "American Beauty", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0169547/img" },
  { id: "tt0137523", name: "Fight Club", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0137523/img" },
  { id: "tt0116282", name: "Fargo", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116282/img" },
  { id: "tt0114814", name: "The Usual Suspects", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114814/img" },
  { id: "tt0120338", name: "Titanic", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0120338/img" },
  { id: "tt0120815", name: "Saving Private Ryan", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120815/img" },
  { id: "tt0107048", name: "Groundhog Day", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0107048/img" },
  { id: "tt0108052", name: "Schindler's List", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108052/img" },
  { id: "tt0110357", name: "The Lion King", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110357/img" },
  { id: "tt0103064", name: "Terminator 2: Judgment Day", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0103064/img" },
  { id: "tt0112641", name: "Casino", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112641/img" },
  { id: "tt0119217", name: "Good Will Hunting", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0119217/img" },
  { id: "tt0104257", name: "A Few Good Men", year: 1992, poster: "https://images.metahub.space/poster/medium/tt0104257/img" },
  { id: "tt0100802", name: "Total Recall", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0100802/img" }
];

const classics2000s = [
  { id: "tt0268978", name: "A Beautiful Mind", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0268978/img" },
  { id: "tt0317248", name: "City of God", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0317248/img" },
  { id: "tt0167261", name: "The Lord of the Rings: The Two Towers", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0167261/img" },
  { id: "tt0167260", name: "The Lord of the Rings: The Return of the King", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0167260/img" },
  { id: "tt0120737", name: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0120737/img" },
  { id: "tt0209144", name: "Memento", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0209144/img" },
  { id: "tt0372784", name: "Batman Begins", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0372784/img" },
  { id: "tt0468569", name: "The Dark Knight", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0468569/img" },
  { id: "tt0361748", name: "Inglourious Basterds", year: 2009, poster: "https://images.metahub.space/poster/medium/tt0361748/img" },
  { id: "tt0434409", name: "V for Vendetta", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0434409/img" },
  { id: "tt0338013", name: "Eternal Sunshine of the Spotless Mind", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0338013/img" },
  { id: "tt0266697", name: "Kill Bill: Volume 1", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0266697/img" },
  { id: "tt0378194", name: "Kill Bill: Volume 2", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0378194/img" },
  { id: "tt0245429", name: "Spirited Away", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0245429/img" },
  { id: "tt0325980", name: "Pirates of the Caribbean", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0325980/img" },
  { id: "tt0172495", name: "Gladiator", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0172495/img" },
  { id: "tt0264464", name: "Catch Me If You Can", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0264464/img" },
  { id: "tt0240772", name: "Ocean's Eleven", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0240772/img" },
  { id: "tt0477348", name: "No Country for Old Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0477348/img" },
  { id: "tt0407887", name: "The Departed", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0407887/img" },
  { id: "tt1375666", name: "Inception", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1375666/img" }
];

const horror = [
  { id: "tt0081505", name: "The Shining", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0081505/img" },
  { id: "tt0078748", name: "Alien", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0078748/img" },
  { id: "tt0090605", name: "Aliens", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0090605/img" },
  { id: "tt0077651", name: "Halloween", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0077651/img" },
  { id: "tt0087800", name: "A Nightmare on Elm Street", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0087800/img" },
  { id: "tt0082418", name: "Friday the 13th", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0082418/img" },
  { id: "tt0103919", name: "Candyman", year: 1992, poster: "https://images.metahub.space/poster/medium/tt0103919/img" },
  { id: "tt0116996", name: "Scream", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116996/img" },
  { id: "tt0144084", name: "American Psycho", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0144084/img" },
  { id: "tt0289043", name: "28 Days Later", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0289043/img" },
  { id: "tt0357109", name: "Saw", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0357109/img" },
  { id: "tt0435625", name: "The Descent", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0435625/img" },
  { id: "tt0167404", name: "The Sixth Sense", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0167404/img" },
  { id: "tt0185937", name: "The Blair Witch Project", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0185937/img" },
  { id: "tt0298148", name: "The Ring", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0298148/img" },
  { id: "tt1179891", name: "Paranormal Activity", year: 2007, poster: "https://images.metahub.space/poster/medium/tt1179891/img" },
  { id: "tt0450385", name: "1408", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0450385/img" }
];

const classicSeries = [
  { id: "tt0086661", name: "The A-Team", year: 1983, poster: "https://images.metahub.space/poster/medium/tt0086661/img" },
  { id: "tt0083437", name: "Knight Rider", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083437/img" },
  { id: "tt0088559", name: "MacGyver", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0088559/img" },
  { id: "tt0086759", name: "Miami Vice", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086759/img" },
  { id: "tt0083399", name: "Cheers", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083399/img" },
  { id: "tt0090290", name: "ALF", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0090290/img" },
  { id: "tt0086687", name: "The Cosby Show", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086687/img" },
  { id: "tt0083373", name: "Family Ties", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083373/img" },
  { id: "tt0080240", name: "Magnum P.I.", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0080240/img" },
  { id: "tt0096697", name: "The Simpsons", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096697/img" },
  { id: "tt0098904", name: "Seinfeld", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098904/img" },
  { id: "tt0098800", name: "The Fresh Prince of Bel-Air", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098800/img" },
  { id: "tt0101009", name: "Home Improvement", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0101009/img" },
  { id: "tt0108757", name: "ER", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0108757/img" },
  { id: "tt0106179", name: "The X-Files", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0106179/img" },
  { id: "tt0118276", name: "Buffy the Vampire Slayer", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0118276/img" },
  { id: "tt0094517", name: "Married with Children", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0094517/img" },
  { id: "tt0098258", name: "Saved by the Bell", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098258/img" },
  { id: "tt0111958", name: "Boy Meets World", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0111958/img" },
  { id: "tt0108778", name: "Friends", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0108778/img" },
  { id: "tt0092337", name: "Full House", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092337/img" },
  { id: "tt0096548", name: "Quantum Leap", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096548/img" },
  { id: "tt0096622", name: "Baywatch", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096622/img" },
  { id: "tt0115147", name: "3rd Rock from the Sun", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0115147/img" },
  { id: "tt0098936", name: "Twin Peaks", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098936/img" },
  { id: "tt0306414", name: "The Wire", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0306414/img" },
  { id: "tt0386676", name: "The Office", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0386676/img" },
  { id: "tt0460649", name: "How I Met Your Mother", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0460649/img" },
  { id: "tt0411008", name: "Lost", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0411008/img" },
  { id: "tt0303461", name: "Firefly", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0303461/img" },
  { id: "tt0367279", name: "Arrested Development", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0367279/img" },
  { id: "tt0285403", name: "Scrubs", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0285403/img" },
  { id: "tt0773262", name: "Dexter", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0773262/img" },
  { id: "tt0903747", name: "Breaking Bad", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0903747/img" },
  { id: "tt0141842", name: "The Sopranos", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0141842/img" },
  { id: "tt0412142", name: "House M.D.", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0412142/img" },
  { id: "tt0290978", name: "24", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0290978/img" },
  { id: "tt0472954", name: "It's Always Sunny in Philadelphia", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0472954/img" }
];

const dramaSeries = [
  { id: "tt0112130", name: "NYPD Blue", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0112130/img" },
  { id: "tt0108757", name: "ER", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0108757/img" },
  { id: "tt0106179", name: "The X-Files", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0106179/img" },
  { id: "tt0141842", name: "The Sopranos", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0141842/img" },
  { id: "tt0306414", name: "The Wire", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0306414/img" },
  { id: "tt0411008", name: "Lost", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0411008/img" },
  { id: "tt0773262", name: "Dexter", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0773262/img" },
  { id: "tt0903747", name: "Breaking Bad", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0903747/img" },
  { id: "tt0098936", name: "Twin Peaks", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098936/img" },
  { id: "tt0290978", name: "24", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0290978/img" },
  { id: "tt0412142", name: "House M.D.", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0412142/img" },
  { id: "tt0413573", name: "Grey's Anatomy", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0413573/img" },
  { id: "tt0080240", name: "Magnum P.I.", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0080240/img" },
  { id: "tt0086759", name: "Miami Vice", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086759/img" },
  { id: "tt0086661", name: "The A-Team", year: 1983, poster: "https://images.metahub.space/poster/medium/tt0086661/img" },
  { id: "tt0083437", name: "Knight Rider", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083437/img" },
  { id: "tt0088559", name: "MacGyver", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0088559/img" },
  { id: "tt0118276", name: "Buffy the Vampire Slayer", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0118276/img" },
  { id: "tt0303461", name: "Firefly", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0303461/img" },
  { id: "tt0364845", name: "Prison Break", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0364845/img" },
  { id: "tt0455275", name: "Heroes", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0455275/img" },
  { id: "tt0247082", name: "CSI: Crime Scene Investigation", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0247082/img" },
  { id: "tt0279600", name: "Criminal Minds", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0279600/img" },
  { id: "tt0185906", name: "Band of Brothers", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0185906/img" },
  { id: "tt0407362", name: "Battlestar Galactica", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0407362/img" },
  { id: "tt0944947", name: "Game of Thrones", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0944947/img" },
  { id: "tt1520211", name: "The Walking Dead", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1520211/img" },
  { id: "tt1475582", name: "Sherlock", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1475582/img" },
  { id: "tt1466074", name: "Justified", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1466074/img" },
  { id: "tt1837888", name: "Homeland", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1837888/img" },
  { id: "tt2364582", name: "Peaky Blinders", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2364582/img" },
  { id: "tt0098844", name: "Beverly Hills, 90210", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098844/img" },
  { id: "tt0374091", name: "Desperate Housewives", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0374091/img" },
  { id: "tt0460627", name: "Ugly Betty", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0460627/img" },
  { id: "tt0285331", name: "The Shield", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0285331/img" },
  { id: "tt0167190", name: "Six Feet Under", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0167190/img" },
  { id: "tt0348914", name: "Nip/Tuck", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0348914/img" },
  { id: "tt1442449", name: "True Blood", year: 2008, poster: "https://images.metahub.space/poster/medium/tt1442449/img" },
  { id: "tt1016216", name: "Mad Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt1016216/img" },
  { id: "tt1535751", name: "Suits", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1535751/img" },
  { id: "tt1222853", name: "True Detective", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1222853/img" },
  { id: "tt0068098", name: "Columbo", year: 1971, poster: "https://images.metahub.space/poster/medium/tt0068098/img" },
  { id: "tt0092455", name: "Star Trek: The Next Generation", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092455/img" },
  { id: "tt0106145", name: "Star Trek: Deep Space Nine", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0106145/img" },
  { id: "tt0112178", name: "Star Trek: Voyager", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112178/img" },
  { id: "tt0108912", name: "Babylon 5", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108912/img" },
  { id: "tt0417299", name: "Avatar: The Last Airbender", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0417299/img" },
  { id: "tt2575988", name: "Narcos", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2575988/img" },
  { id: "tt3032476", name: "Better Call Saul", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3032476/img" },
  { id: "tt4574334", name: "Stranger Things", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4574334/img" },
  { id: "tt5753856", name: "Dark", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5753856/img" },
  { id: "tt1520117", name: "Person of Interest", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1520117/img" },
  { id: "tt2306299", name: "Vikings", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2306299/img" },
  { id: "tt0103359", name: "Quantum Leap", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0103359/img" },
  { id: "tt1796960", name: "Boardwalk Empire", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1796960/img" },
  { id: "tt0758745", name: "Sons of Anarchy", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0758745/img" },
  { id: "tt0285286", name: "The West Wing", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0285286/img" },
  { id: "tt0443604", name: "Shark Tank", year: 2009, poster: "https://images.metahub.space/poster/medium/tt0443604/img" },
  { id: "tt0436992", name: "Doctor Who", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0436992/img" },
  { id: "tt0367279", name: "Arrested Development", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0367279/img" },
  { id: "tt0108778", name: "Law & Order: SVU", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0203259/img" },
  { id: "tt0203259", name: "Law & Order: SVU", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0203259/img" },
  { id: "tt1124373", name: "The Good Wife", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1124373/img" },
  { id: "tt1266020", name: "Parenthood", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1266020/img" },
  { id: "tt0053479", name: "The Twilight Zone", year: 1959, poster: "https://images.metahub.space/poster/medium/tt0053479/img" },
  { id: "tt0062572", name: "Mission: Impossible", year: 1966, poster: "https://images.metahub.space/poster/medium/tt0062572/img" },
  { id: "tt0072500", name: "The Rockford Files", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0072500/img" },
  { id: "tt0072521", name: "Starsky & Hutch", year: 1975, poster: "https://images.metahub.space/poster/medium/tt0072521/img" },
  { id: "tt0077000", name: "The Incredible Hulk", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0077000/img" },
  { id: "tt0078564", name: "Dallas", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0078564/img" },
  { id: "tt0083399", name: "Cheers", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083399/img" },
  { id: "tt0092337", name: "Full House", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092337/img" },
  { id: "tt0096697", name: "The Simpsons", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096697/img" },
  { id: "tt0098800", name: "The Fresh Prince of Bel-Air", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098800/img" },
  { id: "tt0096548", name: "Quantum Leap", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096548/img" },
  { id: "tt1796960", name: "Boardwalk Empire", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1796960/img" },
  { id: "tt2741602", name: "The Americans", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2741602/img" },
  { id: "tt3398228", name: "Silicon Valley", year: 2014, poster: "https://images.metahub.space/poster/medium/tt3398228/img" },
  { id: "tt0460649", name: "How I Met Your Mother", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0460649/img" }
];

const comedySeries = [
  { id: "tt0083399", name: "Cheers", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083399/img" },
  { id: "tt0098904", name: "Seinfeld", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098904/img" },
  { id: "tt0108778", name: "Friends", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0108778/img" },
  { id: "tt0098800", name: "The Fresh Prince of Bel-Air", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098800/img" },
  { id: "tt0092337", name: "Full House", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092337/img" },
  { id: "tt0094517", name: "Married with Children", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0094517/img" },
  { id: "tt0101009", name: "Home Improvement", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0101009/img" },
  { id: "tt0111958", name: "Boy Meets World", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0111958/img" },
  { id: "tt0098258", name: "Saved by the Bell", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098258/img" },
  { id: "tt0086687", name: "The Cosby Show", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086687/img" },
  { id: "tt0083373", name: "Family Ties", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083373/img" },
  { id: "tt0090290", name: "ALF", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0090290/img" },
  { id: "tt0115147", name: "3rd Rock from the Sun", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0115147/img" },
  { id: "tt0096622", name: "Baywatch", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096622/img" },
  { id: "tt0386676", name: "The Office", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0386676/img" },
  { id: "tt0367279", name: "Arrested Development", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0367279/img" },
  { id: "tt0285403", name: "Scrubs", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0285403/img" },
  { id: "tt0460649", name: "How I Met Your Mother", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0460649/img" },
  { id: "tt0472954", name: "It's Always Sunny in Philadelphia", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0472954/img" },
  { id: "tt0098936", name: "Twin Peaks", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098936/img" },
  { id: "tt0096697", name: "The Simpsons", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096697/img" },
  { id: "tt1439629", name: "Community", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1439629/img" },
  { id: "tt1442437", name: "Parks and Recreation", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1442437/img" },
  { id: "tt0773262", name: "Dexter", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0773262/img" },
  { id: "tt0285403", name: "Scrubs", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0285403/img" },
  { id: "tt1327801", name: "Modern Family", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1327801/img" },
  { id: "tt0903747", name: "Breaking Bad", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0903747/img" },
  { id: "tt0052520", name: "The Andy Griffith Show", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0052520/img" },
  { id: "tt0056751", name: "Bewitched", year: 1964, poster: "https://images.metahub.space/poster/medium/tt0056751/img" },
  { id: "tt0057740", name: "Gilligan's Island", year: 1964, poster: "https://images.metahub.space/poster/medium/tt0057740/img" },
  { id: "tt0053502", name: "The Flintstones", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0053502/img" },
  { id: "tt0063929", name: "The Brady Bunch", year: 1969, poster: "https://images.metahub.space/poster/medium/tt0063929/img" },
  { id: "tt0072505", name: "Happy Days", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0072505/img" },
  { id: "tt0075927", name: "Three's Company", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0075927/img" },
  { id: "tt0078622", name: "Mork & Mindy", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0078622/img" },
  { id: "tt0080306", name: "Diff'rent Strokes", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0080306/img" },
  { id: "tt0096548", name: "Quantum Leap", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096548/img" },
  { id: "tt0098844", name: "Beverly Hills, 90210", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098844/img" },
  { id: "tt0103359", name: "Step by Step", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0103359/img" },
  { id: "tt0106008", name: "Sister, Sister", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0106008/img" },
  { id: "tt0114574", name: "Everybody Loves Raymond", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0114574/img" },
  { id: "tt0115243", name: "3rd Rock from the Sun", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0115147/img" },
  { id: "tt0120570", name: "Will & Grace", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120570/img" },
  { id: "tt0210921", name: "Malcolm in the Middle", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0210921/img" },
  { id: "tt0299226", name: "The King of Queens", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0299226/img" },
  { id: "tt0318283", name: "Two and a Half Men", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0318283/img" },
  { id: "tt0367279", name: "Arrested Development", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0367279/img" },
  { id: "tt0397442", name: "Extras", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0397442/img" },
  { id: "tt0898266", name: "The Big Bang Theory", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0898266/img" },
  { id: "tt1442437", name: "Parks and Recreation", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1442437/img" },
  { id: "tt1439629", name: "Community", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1439629/img" },
  { id: "tt1586680", name: "Louie", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1586680/img" },
  { id: "tt2085059", name: "Black Mirror", year: 2011, poster: "https://images.metahub.space/poster/medium/tt2085059/img" },
  { id: "tt2861424", name: "Rick and Morty", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2861424/img" },
  { id: "tt3501074", name: "Master of None", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3501074/img" },
  { id: "tt4158110", name: "Mr. Robot", year: 2015, poster: "https://images.metahub.space/poster/medium/tt4158110/img" },
  { id: "tt3526078", name: "Unbreakable Kimmy Schmidt", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3526078/img" },
  { id: "tt5753856", name: "Dark", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5753856/img" },
  { id: "tt0348914", name: "Curb Your Enthusiasm", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0264235/img" },
  { id: "tt0264235", name: "Curb Your Enthusiasm", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0264235/img" },
  { id: "tt3398228", name: "Silicon Valley", year: 2014, poster: "https://images.metahub.space/poster/medium/tt3398228/img" },
  { id: "tt0452046", name: "Psych", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0452046/img" },
  { id: "tt1600195", name: "Brooklyn Nine-Nine", year: 2013, poster: "https://images.metahub.space/poster/medium/tt1600195/img" },
  { id: "tt5180504", name: "The Good Place", year: 2016, poster: "https://images.metahub.space/poster/medium/tt5180504/img" }
];

const bestPictureWinners = [
  { id: "tt28607951", name: "Anora", year: 2024, poster: "https://images.metahub.space/poster/medium/tt28607951/img" },
  { id: "tt15398776", name: "Oppenheimer", year: 2023, poster: "https://images.metahub.space/poster/medium/tt15398776/img" },
  { id: "tt6710474", name: "Everything Everywhere All at Once", year: 2022, poster: "https://images.metahub.space/poster/medium/tt6710474/img" },
  { id: "tt10366460", name: "CODA", year: 2021, poster: "https://images.metahub.space/poster/medium/tt10366460/img" },
  { id: "tt9770150", name: "Nomadland", year: 2020, poster: "https://images.metahub.space/poster/medium/tt9770150/img" },
  { id: "tt6751668", name: "Parasite", year: 2019, poster: "https://images.metahub.space/poster/medium/tt6751668/img" },
  { id: "tt6966692", name: "Green Book", year: 2018, poster: "https://images.metahub.space/poster/medium/tt6966692/img" },
  { id: "tt5580390", name: "The Shape of Water", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5580390/img" },
  { id: "tt4975722", name: "Moonlight", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4975722/img" },
  { id: "tt1895587", name: "Spotlight", year: 2015, poster: "https://images.metahub.space/poster/medium/tt1895587/img" },
  { id: "tt2562232", name: "Birdman", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2562232/img" },
  { id: "tt2024544", name: "12 Years a Slave", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2024544/img" },
  { id: "tt1024648", name: "Argo", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1024648/img" },
  { id: "tt1655442", name: "The Artist", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1655442/img" },
  { id: "tt1504320", name: "The King's Speech", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1504320/img" },
  { id: "tt0887912", name: "The Hurt Locker", year: 2009, poster: "https://images.metahub.space/poster/medium/tt0887912/img" },
  { id: "tt1010048", name: "Slumdog Millionaire", year: 2008, poster: "https://images.metahub.space/poster/medium/tt1010048/img" },
  { id: "tt0477348", name: "No Country for Old Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0477348/img" },
  { id: "tt0407887", name: "The Departed", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0407887/img" },
  { id: "tt0375679", name: "Crash", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0375679/img" },
  { id: "tt0405159", name: "Million Dollar Baby", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0405159/img" },
  { id: "tt0167260", name: "The Lord of the Rings: The Return of the King", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0167260/img" },
  { id: "tt0299658", name: "Chicago", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0299658/img" },
  { id: "tt0268978", name: "A Beautiful Mind", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0268978/img" },
  { id: "tt0172495", name: "Gladiator", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0172495/img" },
  { id: "tt0169547", name: "American Beauty", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0169547/img" },
  { id: "tt0138097", name: "Shakespeare in Love", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0138097/img" },
  { id: "tt0120338", name: "Titanic", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0120338/img" },
  { id: "tt0116209", name: "The English Patient", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116209/img" },
  { id: "tt0112573", name: "Braveheart", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112573/img" },
  { id: "tt0109830", name: "Forrest Gump", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0109830/img" },
  { id: "tt0108052", name: "Schindler's List", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108052/img" },
  { id: "tt0105695", name: "Unforgiven", year: 1992, poster: "https://images.metahub.space/poster/medium/tt0105695/img" },
  { id: "tt0102926", name: "The Silence of the Lambs", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0102926/img" },
  { id: "tt0099348", name: "Dances with Wolves", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0099348/img" },
  { id: "tt0097239", name: "Driving Miss Daisy", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0097239/img" },
  { id: "tt0095953", name: "Rain Man", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0095953/img" },
  { id: "tt0093389", name: "The Last Emperor", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093389/img" },
  { id: "tt0091763", name: "Platoon", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0091763/img" },
  { id: "tt0089755", name: "Out of Africa", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0089755/img" },
  { id: "tt0086879", name: "Amadeus", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086879/img" },
  { id: "tt0086425", name: "Terms of Endearment", year: 1983, poster: "https://images.metahub.space/poster/medium/tt0086425/img" },
  { id: "tt0083987", name: "Gandhi", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083987/img" },
  { id: "tt0082158", name: "Chariots of Fire", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082158/img" },
  { id: "tt0081283", name: "Ordinary People", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0081283/img" },
  { id: "tt0079417", name: "Kramer vs. Kramer", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0079417/img" },
  { id: "tt0077416", name: "The Deer Hunter", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0077416/img" },
  { id: "tt0075686", name: "Annie Hall", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0075686/img" },
  { id: "tt0075148", name: "Rocky", year: 1976, poster: "https://images.metahub.space/poster/medium/tt0075148/img" },
  { id: "tt0073486", name: "One Flew Over the Cuckoo's Nest", year: 1975, poster: "https://images.metahub.space/poster/medium/tt0073486/img" },
  { id: "tt0071562", name: "The Godfather Part II", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0071562/img" },
  { id: "tt0070735", name: "The Sting", year: 1973, poster: "https://images.metahub.space/poster/medium/tt0070735/img" },
  { id: "tt0068646", name: "The Godfather", year: 1972, poster: "https://images.metahub.space/poster/medium/tt0068646/img" },
  { id: "tt0067116", name: "The French Connection", year: 1971, poster: "https://images.metahub.space/poster/medium/tt0067116/img" },
  { id: "tt0066206", name: "Patton", year: 1970, poster: "https://images.metahub.space/poster/medium/tt0066206/img" },
  { id: "tt0064665", name: "Midnight Cowboy", year: 1969, poster: "https://images.metahub.space/poster/medium/tt0064665/img" },
  { id: "tt0063385", name: "Oliver!", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0063385/img" },
  { id: "tt0061811", name: "In the Heat of the Night", year: 1967, poster: "https://images.metahub.space/poster/medium/tt0061811/img" },
  { id: "tt0060665", name: "A Man for All Seasons", year: 1966, poster: "https://images.metahub.space/poster/medium/tt0060665/img" },
  { id: "tt0059742", name: "The Sound of Music", year: 1965, poster: "https://images.metahub.space/poster/medium/tt0059742/img" },
  { id: "tt0058385", name: "My Fair Lady", year: 1964, poster: "https://images.metahub.space/poster/medium/tt0058385/img" },
  { id: "tt0057590", name: "Tom Jones", year: 1963, poster: "https://images.metahub.space/poster/medium/tt0057590/img" },
  { id: "tt0056172", name: "Lawrence of Arabia", year: 1962, poster: "https://images.metahub.space/poster/medium/tt0056172/img" },
  { id: "tt0055614", name: "West Side Story", year: 1961, poster: "https://images.metahub.space/poster/medium/tt0055614/img" },
  { id: "tt0053604", name: "The Apartment", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0053604/img" },
  { id: "tt0052618", name: "Ben-Hur", year: 1959, poster: "https://images.metahub.space/poster/medium/tt0052618/img" },
  { id: "tt0051658", name: "Gigi", year: 1958, poster: "https://images.metahub.space/poster/medium/tt0051658/img" },
  { id: "tt0050212", name: "The Bridge on the River Kwai", year: 1957, poster: "https://images.metahub.space/poster/medium/tt0050212/img" },
  { id: "tt0048960", name: "Around the World in 80 Days", year: 1956, poster: "https://images.metahub.space/poster/medium/tt0048960/img" },
  { id: "tt0048356", name: "Marty", year: 1955, poster: "https://images.metahub.space/poster/medium/tt0048356/img" },
  { id: "tt0047296", name: "On the Waterfront", year: 1954, poster: "https://images.metahub.space/poster/medium/tt0047296/img" },
  { id: "tt0045793", name: "From Here to Eternity", year: 1953, poster: "https://images.metahub.space/poster/medium/tt0045793/img" },
  { id: "tt0044672", name: "The Greatest Show on Earth", year: 1952, poster: "https://images.metahub.space/poster/medium/tt0044672/img" },
  { id: "tt0043278", name: "An American in Paris", year: 1951, poster: "https://images.metahub.space/poster/medium/tt0043278/img" },
  { id: "tt0042192", name: "All About Eve", year: 1950, poster: "https://images.metahub.space/poster/medium/tt0042192/img" },
  { id: "tt0041113", name: "All the King's Men", year: 1949, poster: "https://images.metahub.space/poster/medium/tt0041113/img" },
  { id: "tt0040416", name: "Hamlet", year: 1948, poster: "https://images.metahub.space/poster/medium/tt0040416/img" },
  { id: "tt0039416", name: "Gentleman's Agreement", year: 1947, poster: "https://images.metahub.space/poster/medium/tt0039416/img" },
  { id: "tt0036868", name: "The Best Years of Our Lives", year: 1946, poster: "https://images.metahub.space/poster/medium/tt0036868/img" },
  { id: "tt0037884", name: "The Lost Weekend", year: 1945, poster: "https://images.metahub.space/poster/medium/tt0037884/img" },
  { id: "tt0036775", name: "Going My Way", year: 1944, poster: "https://images.metahub.space/poster/medium/tt0036775/img" },
  { id: "tt0034583", name: "Casablanca", year: 1942, poster: "https://images.metahub.space/poster/medium/tt0034583/img" },
  { id: "tt0035093", name: "Mrs. Miniver", year: 1942, poster: "https://images.metahub.space/poster/medium/tt0035093/img" },
  { id: "tt0033729", name: "How Green Was My Valley", year: 1941, poster: "https://images.metahub.space/poster/medium/tt0033729/img" },
  { id: "tt0032976", name: "Rebecca", year: 1940, poster: "https://images.metahub.space/poster/medium/tt0032976/img" },
  { id: "tt0031381", name: "Gone with the Wind", year: 1939, poster: "https://images.metahub.space/poster/medium/tt0031381/img" },
  { id: "tt0030993", name: "You Can't Take It with You", year: 1938, poster: "https://images.metahub.space/poster/medium/tt0030993/img" },
  { id: "tt0029146", name: "The Life of Emile Zola", year: 1937, poster: "https://images.metahub.space/poster/medium/tt0029146/img" },
  { id: "tt0027698", name: "The Great Ziegfeld", year: 1936, poster: "https://images.metahub.space/poster/medium/tt0027698/img" },
  { id: "tt0026752", name: "Mutiny on the Bounty", year: 1935, poster: "https://images.metahub.space/poster/medium/tt0026752/img" },
  { id: "tt0025316", name: "It Happened One Night", year: 1934, poster: "https://images.metahub.space/poster/medium/tt0025316/img" },
  { id: "tt0022958", name: "Grand Hotel", year: 1932, poster: "https://images.metahub.space/poster/medium/tt0022958/img" },
  { id: "tt0021746", name: "Cimarron", year: 1931, poster: "https://images.metahub.space/poster/medium/tt0021746/img" },
  { id: "tt0020629", name: "All Quiet on the Western Front", year: 1930, poster: "https://images.metahub.space/poster/medium/tt0020629/img" },
  { id: "tt0019729", name: "The Broadway Melody", year: 1929, poster: "https://images.metahub.space/poster/medium/tt0019729/img" },
  { id: "tt0018578", name: "Wings", year: 1927, poster: "https://images.metahub.space/poster/medium/tt0018578/img" }
];

const awardDramaSeries = [
  { id: "tt0141842", name: "The Sopranos", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0141842/img" },
  { id: "tt0306414", name: "The Wire", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0306414/img" },
  { id: "tt0903747", name: "Breaking Bad", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0903747/img" },
  { id: "tt0944947", name: "Game of Thrones", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0944947/img" },
  { id: "tt1016216", name: "Mad Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt1016216/img" },
  { id: "tt0185906", name: "Band of Brothers", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0185906/img" },
  { id: "tt0285286", name: "The West Wing", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0285286/img" },
  { id: "tt0773262", name: "Dexter", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0773262/img" },
  { id: "tt1222853", name: "True Detective", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1222853/img" },
  { id: "tt3032476", name: "Better Call Saul", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3032476/img" },
  { id: "tt2364582", name: "Peaky Blinders", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2364582/img" },
  { id: "tt1837888", name: "Homeland", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1837888/img" },
  { id: "tt1796960", name: "Boardwalk Empire", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1796960/img" },
  { id: "tt0167190", name: "Six Feet Under", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0167190/img" },
  { id: "tt0285331", name: "The Shield", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0285331/img" },
  { id: "tt0758745", name: "Sons of Anarchy", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0758745/img" },
  { id: "tt1442449", name: "True Blood", year: 2008, poster: "https://images.metahub.space/poster/medium/tt1442449/img" },
  { id: "tt1475582", name: "Sherlock", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1475582/img" },
  { id: "tt2306299", name: "Vikings", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2306299/img" },
  { id: "tt2575988", name: "Narcos", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2575988/img" },
  { id: "tt4574334", name: "Stranger Things", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4574334/img" },
  { id: "tt5208196", name: "The Crown", year: 2016, poster: "https://images.metahub.space/poster/medium/tt5208196/img" },
  { id: "tt5753856", name: "Dark", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5753856/img" },
  { id: "tt2741602", name: "The Americans", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2741602/img" },
  { id: "tt1520211", name: "The Walking Dead", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1520211/img" },
  { id: "tt1466074", name: "Justified", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1466074/img" },
  { id: "tt2802850", name: "Fargo", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2802850/img" },
  { id: "tt1535751", name: "Suits", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1535751/img" },
  { id: "tt0412142", name: "House M.D.", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0412142/img" },
  { id: "tt0411008", name: "Lost", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0411008/img" },
  { id: "tt0098936", name: "Twin Peaks", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098936/img" },
  { id: "tt0290978", name: "24", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0290978/img" },
  { id: "tt0455275", name: "Heroes", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0455275/img" },
  { id: "tt0364845", name: "Prison Break", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0364845/img" },
  { id: "tt0407362", name: "Battlestar Galactica", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0407362/img" },
  { id: "tt1124373", name: "The Good Wife", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1124373/img" },
  { id: "tt1520117", name: "Person of Interest", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1520117/img" },
  { id: "tt4846340", name: "This Is Us", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4846340/img" },
  { id: "tt0436992", name: "Doctor Who", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0436992/img" },
  { id: "tt0203259", name: "Law & Order: SVU", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0203259/img" }
];

const sciFi = [
  { id: "tt0076759", name: "Star Wars: A New Hope", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0076759/img" },
  { id: "tt0080684", name: "The Empire Strikes Back", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0080684/img" },
  { id: "tt0083658", name: "Blade Runner", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083658/img" },
  { id: "tt0078788", name: "Close Encounters of the Third Kind", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0078788/img" },
  { id: "tt0082971", name: "E.T. the Extra-Terrestrial", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0082971/img" },
  { id: "tt0133093", name: "The Matrix", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0133093/img" },
  { id: "tt0114709", name: "2001: A Space Odyssey", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0062622/img" },
  { id: "tt1375666", name: "Inception", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1375666/img" },
  { id: "tt0770828", name: "Man of Steel", year: 2013, poster: "https://images.metahub.space/poster/medium/tt0770828/img" },
  { id: "tt1454468", name: "Gravity", year: 2013, poster: "https://images.metahub.space/poster/medium/tt1454468/img" },
  { id: "tt0816692", name: "Interstellar", year: 2014, poster: "https://images.metahub.space/poster/medium/tt0816692/img" },
  { id: "tt1535109", name: "Ex Machina", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1535109/img" },
  { id: "tt1392190", name: "Mad Max: Fury Road", year: 2015, poster: "https://images.metahub.space/poster/medium/tt1392190/img" },
  { id: "tt3659388", name: "The Martian", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3659388/img" },
  { id: "tt2543164", name: "Arrival", year: 2016, poster: "https://images.metahub.space/poster/medium/tt2543164/img" },
  { id: "tt1856101", name: "Blade Runner 2049", year: 2017, poster: "https://images.metahub.space/poster/medium/tt1856101/img" },
  { id: "tt0425112", name: "District 9", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1136608/img" },
  { id: "tt0093773", name: "Predator", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093773/img" },
  { id: "tt0078748", name: "Alien", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0078748/img" },
  { id: "tt0090605", name: "Aliens", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0090605/img" },
  { id: "tt0088763", name: "Back to the Future", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0088763/img" },
  { id: "tt0103064", name: "Terminator 2: Judgment Day", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0103064/img" },
  { id: "tt0209144", name: "Memento", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0209144/img" },
  { id: "tt0434409", name: "V for Vendetta", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0434409/img" },
  { id: "tt0381681", name: "Children of Men", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0381681/img" }
];

const actionThriller = [
  { id: "tt0095016", name: "Die Hard", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0095016/img" },
  { id: "tt0086960", name: "Beverly Hills Cop", year: 1984, poster: "https://images.metahub.space/poster/medium/tt0086960/img" },
  { id: "tt0092099", name: "Top Gun", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0092099/img" },
  { id: "tt0111257", name: "Speed", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0111257/img" },
  { id: "tt0102685", name: "Point Break", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0102685/img" },
  { id: "tt0112573", name: "Braveheart", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112573/img" },
  { id: "tt0114369", name: "Se7en", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114369/img" },
  { id: "tt0120815", name: "Saving Private Ryan", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120815/img" },
  { id: "tt0266543", name: "The Bourne Identity", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0258463/img" },
  { id: "tt0372183", name: "The Bourne Supremacy", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0372183/img" },
  { id: "tt0440963", name: "The Bourne Ultimatum", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0440963/img" },
  { id: "tt0317219", name: "Casino Royale", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0381061/img" },
  { id: "tt0113277", name: "Heat", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0113277/img" },
  { id: "tt0110413", name: "Léon: The Professional", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110413/img" },
  { id: "tt0120735", name: "Lock, Stock and Two Smoking Barrels", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120735/img" },
  { id: "tt1285016", name: "The Town", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1285016/img" },
  { id: "tt1343092", name: "Taken", year: 2008, poster: "https://images.metahub.space/poster/medium/tt1343092/img" },
  { id: "tt0437086", name: "Transformers", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0418279/img" },
  { id: "tt1570728", name: "Mission: Impossible – Ghost Protocol", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1229238/img" },
  { id: "tt2024544", name: "John Wick", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2911666/img" },
  { id: "tt1798684", name: "Mad Max: Fury Road", year: 2015, poster: "https://images.metahub.space/poster/medium/tt1392190/img" },
  { id: "tt0268126", name: "Catch Me If You Can", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0264464/img" },
  { id: "tt0082971", name: "Raiders of the Lost Ark", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082971/img" },
  { id: "tt0266543", name: "Ocean's Eleven", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0240772/img" },
  { id: "tt0093058", name: "Full Metal Jacket", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093058/img" }
];

const animatedFamily = [
  { id: "tt0114709", name: "Toy Story", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114709/img" },
  { id: "tt0120363", name: "Toy Story 2", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0120363/img" },
  { id: "tt0435761", name: "Toy Story 3", year: 2010, poster: "https://images.metahub.space/poster/medium/tt0435761/img" },
  { id: "tt0382932", name: "Ratatouille", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0382932/img" },
  { id: "tt0317219", name: "Finding Nemo", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0266543/img" },
  { id: "tt0266543", name: "Monsters, Inc.", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0198781/img" },
  { id: "tt0449059", name: "WALL·E", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0449059/img" },
  { id: "tt1049413", name: "Up", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1049413/img" },
  { id: "tt1727824", name: "Brave", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1217209/img" },
  { id: "tt2096673", name: "Inside Out", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2096673/img" },
  { id: "tt0245429", name: "Spirited Away", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0245429/img" },
  { id: "tt0347149", name: "Howl's Moving Castle", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0347149/img" },
  { id: "tt0096283", name: "My Neighbor Totoro", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0096283/img" },
  { id: "tt0110357", name: "The Lion King", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110357/img" },
  { id: "tt0103639", name: "Aladdin", year: 1992, poster: "https://images.metahub.space/poster/medium/tt0103639/img" },
  { id: "tt0109830", name: "The Little Mermaid", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0097757/img" },
  { id: "tt0120623", name: "A Bug's Life", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120623/img" },
  { id: "tt0317219", name: "Shrek", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0126029/img" },
  { id: "tt0298148", name: "Shrek 2", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0298148/img" },
  { id: "tt0765446", name: "Kung Fu Panda", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0441773/img" },
  { id: "tt0120917", name: "The Iron Giant", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0129167/img" },
  { id: "tt0268380", name: "Ice Age", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0268380/img" },
  { id: "tt0120338", name: "Mulan", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120762/img" },
  { id: "tt0435761", name: "The Incredibles", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0317705/img" },
  { id: "tt1045658", name: "Coraline", year: 2009, poster: "https://images.metahub.space/poster/medium/tt0327597/img" }
];

const romanceRomCom = [
  { id: "tt0108160", name: "Sleepless in Seattle", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108160/img" },
  { id: "tt0120338", name: "You've Got Mail", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0128853/img" },
  { id: "tt0119822", name: "My Best Friend's Wedding", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0119822/img" },
  { id: "tt0116583", name: "Jerry Maguire", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116583/img" },
  { id: "tt0172493", name: "Notting Hill", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0163978/img" },
  { id: "tt0318649", name: "Love Actually", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0314331/img" },
  { id: "tt0381061", name: "Hitch", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0386588/img" },
  { id: "tt0454921", name: "The Proposal", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1041829/img" },
  { id: "tt0266697", name: "Crazy, Stupid, Love.", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1570728/img" },
  { id: "tt1798709", name: "Her", year: 2013, poster: "https://images.metahub.space/poster/medium/tt1798709/img" },
  { id: "tt0338013", name: "Eternal Sunshine of the Spotless Mind", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0338013/img" },
  { id: "tt0120338", name: "Titanic", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0120338/img" },
  { id: "tt0119217", name: "Good Will Hunting", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0119217/img" },
  { id: "tt0109830", name: "Forrest Gump", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0109830/img" },
  { id: "tt0094721", name: "When Harry Met Sally...", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098258/img" },
  { id: "tt0107048", name: "Groundhog Day", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0107048/img" },
  { id: "tt0240772", name: "Pretty Woman", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0100405/img" },
  { id: "tt0102494", name: "Four Weddings and a Funeral", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0109831/img" },
  { id: "tt0266543", name: "The Notebook", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0332280/img" },
  { id: "tt0493464", name: "Atonement", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0783233/img" },
  { id: "tt1605783", name: "La La Land", year: 2016, poster: "https://images.metahub.space/poster/medium/tt3783958/img" },
  { id: "tt5013056", name: "Call Me by Your Name", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5013056/img" },
  { id: "tt2948356", name: "The Big Sick", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5607976/img" },
  { id: "tt7131622", name: "Crazy Rich Asians", year: 2018, poster: "https://images.metahub.space/poster/medium/tt3104988/img" },
  { id: "tt6751668", name: "About Time", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2194499/img" }
];

const crimeGangster = [
  { id: "tt0099685", name: "Goodfellas", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0099685/img" },
  { id: "tt0110912", name: "Pulp Fiction", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110912/img" },
  { id: "tt0068646", name: "The Godfather", year: 1972, poster: "https://images.metahub.space/poster/medium/tt0068646/img" },
  { id: "tt0071562", name: "The Godfather Part II", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0071562/img" },
  { id: "tt0112641", name: "Casino", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112641/img" },
  { id: "tt0114814", name: "The Usual Suspects", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114814/img" },
  { id: "tt0116282", name: "Fargo", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116282/img" },
  { id: "tt0407887", name: "The Departed", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0407887/img" },
  { id: "tt0240772", name: "Ocean's Eleven", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0240772/img" },
  { id: "tt0266697", name: "Kill Bill: Volume 1", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0266697/img" },
  { id: "tt0120735", name: "Lock, Stock and Two Smoking Barrels", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120735/img" },
  { id: "tt0187078", name: "Snatch", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0208092/img" },
  { id: "tt0113277", name: "Heat", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0113277/img" },
  { id: "tt0110413", name: "Léon: The Professional", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110413/img" },
  { id: "tt0264464", name: "Catch Me If You Can", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0264464/img" },
  { id: "tt0317248", name: "City of God", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0317248/img" },
  { id: "tt0477348", name: "No Country for Old Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0477348/img" },
  { id: "tt1305806", name: "The Secret in Their Eyes", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1305806/img" },
  { id: "tt1285016", name: "The Town", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1285016/img" },
  { id: "tt1375666", name: "Drive", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0780504/img" },
  { id: "tt1340800", name: "The Place Beyond the Pines", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1817771/img" },
  { id: "tt2267998", name: "Gone Girl", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2267998/img" },
  { id: "tt3741834", name: "Sicario", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3741834/img" },
  { id: "tt0101414", name: "The Silence of the Lambs", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0101414/img" },
  { id: "tt4080016", name: "Hell or High Water", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4080016/img" }
];

const western = [
  { id: "tt0060196", name: "The Good, the Bad and the Ugly", year: 1966, poster: "https://images.metahub.space/poster/medium/tt0060196/img" },
  { id: "tt0064116", name: "Once Upon a Time in the West", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0064116/img" },
  { id: "tt0047296", name: "Shane", year: 1953, poster: "https://images.metahub.space/poster/medium/tt0046303/img" },
  { id: "tt0054047", name: "The Magnificent Seven", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0054047/img" },
  { id: "tt0057115", name: "How the West Was Won", year: 1962, poster: "https://images.metahub.space/poster/medium/tt0056085/img" },
  { id: "tt0112573", name: "Braveheart", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0112573/img" },
  { id: "tt0059578", name: "For a Few Dollars More", year: 1965, poster: "https://images.metahub.space/poster/medium/tt0059578/img" },
  { id: "tt0077631", name: "Butch Cassidy and the Sundance Kid", year: 1969, poster: "https://images.metahub.space/poster/medium/tt0064115/img" },
  { id: "tt0758758", name: "3:10 to Yuma", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0381849/img" },
  { id: "tt0361748", name: "True Grit", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1403865/img" },
  { id: "tt0477348", name: "No Country for Old Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0477348/img" },
  { id: "tt4080016", name: "Hell or High Water", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4080016/img" },
  { id: "tt3460252", name: "The Hateful Eight", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3460252/img" },
  { id: "tt0266697", name: "Django Unchained", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1853728/img" },
  { id: "tt1375666", name: "Hostiles", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5478478/img" },
  { id: "tt0112641", name: "Tombstone", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108358/img" },
  { id: "tt0093779", name: "Silverado", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0090022/img" },
  { id: "tt0060522", name: "The Wild Bunch", year: 1969, poster: "https://images.metahub.space/poster/medium/tt0065214/img" },
  { id: "tt0053221", name: "Rio Bravo", year: 1959, poster: "https://images.metahub.space/poster/medium/tt0053221/img" },
  { id: "tt0045061", name: "High Noon", year: 1952, poster: "https://images.metahub.space/poster/medium/tt0044706/img" }
];

const superhero = [
  { id: "tt0371746", name: "Iron Man", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0371746/img" },
  { id: "tt0458339", name: "Captain America: The First Avenger", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0458339/img" },
  { id: "tt0848228", name: "The Avengers", year: 2012, poster: "https://images.metahub.space/poster/medium/tt0848228/img" },
  { id: "tt1843866", name: "Captain America: The Winter Soldier", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1843866/img" },
  { id: "tt2395427", name: "Avengers: Age of Ultron", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2395427/img" },
  { id: "tt3498820", name: "Captain America: Civil War", year: 2016, poster: "https://images.metahub.space/poster/medium/tt3498820/img" },
  { id: "tt3501632", name: "Thor: Ragnarok", year: 2017, poster: "https://images.metahub.space/poster/medium/tt3501632/img" },
  { id: "tt4154756", name: "Avengers: Infinity War", year: 2018, poster: "https://images.metahub.space/poster/medium/tt4154756/img" },
  { id: "tt4154796", name: "Avengers: Endgame", year: 2019, poster: "https://images.metahub.space/poster/medium/tt4154796/img" },
  { id: "tt1825683", name: "Black Panther", year: 2018, poster: "https://images.metahub.space/poster/medium/tt1825683/img" },
  { id: "tt1211837", name: "Doctor Strange", year: 2016, poster: "https://images.metahub.space/poster/medium/tt1211837/img" },
  { id: "tt0372784", name: "Batman Begins", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0372784/img" },
  { id: "tt0468569", name: "The Dark Knight", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0468569/img" },
  { id: "tt1345836", name: "The Dark Knight Rises", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1345836/img" },
  { id: "tt0107290", name: "Superman", year: 1978, poster: "https://images.metahub.space/poster/medium/tt0078346/img" },
  { id: "tt0316654", name: "Spider-Man", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0145487/img" },
  { id: "tt0974015", name: "Wonder Woman", year: 2017, poster: "https://images.metahub.space/poster/medium/tt0451279/img" },
  { id: "tt1477834", name: "Aquaman", year: 2018, poster: "https://images.metahub.space/poster/medium/tt1477834/img" },
  { id: "tt6320628", name: "Spider-Man: Into the Spider-Verse", year: 2018, poster: "https://images.metahub.space/poster/medium/tt4633694/img" },
  { id: "tt2015381", name: "Guardians of the Galaxy", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2015381/img" },
  { id: "tt3385516", name: "Ant-Man", year: 2015, poster: "https://images.metahub.space/poster/medium/tt0478970/img" },
  { id: "tt1219289", name: "Dredd", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1343727/img" },
  { id: "tt0289765", name: "X2: X-Men United", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0290334/img" },
  { id: "tt0376994", name: "X-Men: Days of Future Past", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1877832/img" },
  { id: "tt1431045", name: "Deadpool", year: 2016, poster: "https://images.metahub.space/poster/medium/tt1431045/img" }
];

const documentaries = [
  { id: "tt0418279", name: "March of the Penguins", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0428803/img" },
  { id: "tt0385661", name: "An Inconvenient Truth", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0497116/img" },
  { id: "tt1798709", name: "Amy", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2870648/img" },
  { id: "tt0185937", name: "Super Size Me", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0390521/img" },
  { id: "tt1787660", name: "The Act of Killing", year: 2012, poster: "https://images.metahub.space/poster/medium/tt2375605/img" },
  { id: "tt0361748", name: "Bowling for Columbine", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0310793/img" },
  { id: "tt0266697", name: "Fahrenheit 9/11", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0361596/img" },
  { id: "tt0112641", name: "Hoop Dreams", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110057/img" },
  { id: "tt1179891", name: "Exit Through the Gift Shop", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1587707/img" },
  { id: "tt0478304", name: "Man on Wire", year: 2008, poster: "https://images.metahub.space/poster/medium/tt1155592/img" },
  { id: "tt1677720", name: "The Imposter", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1966604/img" },
  { id: "tt2183034", name: "The Square", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2486682/img" },
  { id: "tt3640424", name: "Citizenfour", year: 2014, poster: "https://images.metahub.space/poster/medium/tt4044364/img" },
  { id: "tt3741834", name: "13th", year: 2016, poster: "https://images.metahub.space/poster/medium/tt5895028/img" },
  { id: "tt5580390", name: "Won't You Be My Neighbor?", year: 2018, poster: "https://images.metahub.space/poster/medium/tt7681726/img" },
  { id: "tt1966604", name: "Free Solo", year: 2018, poster: "https://images.metahub.space/poster/medium/tt7775622/img" },
  { id: "tt6751668", name: "Three Identical Strangers", year: 2018, poster: "https://images.metahub.space/poster/medium/tt7155792/img" },
  { id: "tt10272386", name: "The Last Dance", year: 2020, poster: "https://images.metahub.space/poster/medium/tt8420184/img" },
  { id: "tt1160419", name: "Icarus", year: 2017, poster: "https://images.metahub.space/poster/medium/tt6334218/img" },
  { id: "tt1745960", name: "Into the Inferno", year: 2016, poster: "https://images.metahub.space/poster/medium/tt5405220/img" },
  { id: "tt0285403", name: "Grizzly Man", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0437078/img" },
  { id: "tt0303461", name: "Planet Earth", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0795176/img" },
  { id: "tt0367279", name: "Planet Earth II", year: 2016, poster: "https://images.metahub.space/poster/medium/tt5491994/img" },
  { id: "tt0108778", name: "Our Planet", year: 2019, poster: "https://images.metahub.space/poster/medium/tt8044286/img" },
  { id: "tt0460649", name: "Blackfish", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2545118/img" }
];

const topRatedMovies = [
  { id: "tt0111161", name: "The Shawshank Redemption", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0111161/img" },
  { id: "tt0068646", name: "The Godfather", year: 1972, poster: "https://images.metahub.space/poster/medium/tt0068646/img" },
  { id: "tt0468569", name: "The Dark Knight", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0468569/img" },
  { id: "tt0071562", name: "The Godfather Part II", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0071562/img" },
  { id: "tt0050083", name: "12 Angry Men", year: 1957, poster: "https://images.metahub.space/poster/medium/tt0050083/img" },
  { id: "tt0108052", name: "Schindler's List", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108052/img" },
  { id: "tt0167260", name: "The Lord of the Rings: The Return of the King", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0167260/img" },
  { id: "tt0110912", name: "Pulp Fiction", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110912/img" },
  { id: "tt0060196", name: "The Good, the Bad and the Ugly", year: 1966, poster: "https://images.metahub.space/poster/medium/tt0060196/img" },
  { id: "tt0137523", name: "Fight Club", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0137523/img" },
  { id: "tt0109830", name: "Forrest Gump", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0109830/img" },
  { id: "tt1375666", name: "Inception", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1375666/img" },
  { id: "tt0080684", name: "Star Wars: The Empire Strikes Back", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0080684/img" },
  { id: "tt0133093", name: "The Matrix", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0133093/img" },
  { id: "tt0099685", name: "Goodfellas", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0099685/img" },
  { id: "tt0073486", name: "One Flew Over the Cuckoo's Nest", year: 1975, poster: "https://images.metahub.space/poster/medium/tt0073486/img" },
  { id: "tt0114369", name: "Se7en", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114369/img" },
  { id: "tt0038650", name: "It's a Wonderful Life", year: 1946, poster: "https://images.metahub.space/poster/medium/tt0038650/img" },
  { id: "tt0102926", name: "The Silence of the Lambs", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0102926/img" },
  { id: "tt0047478", name: "Seven Samurai", year: 1954, poster: "https://images.metahub.space/poster/medium/tt0047478/img" },
  { id: "tt0120815", name: "Saving Private Ryan", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120815/img" },
  { id: "tt0317248", name: "City of God", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0317248/img" },
  { id: "tt0118799", name: "Life Is Beautiful", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0118799/img" },
  { id: "tt0120689", name: "The Green Mile", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0120689/img" },
  { id: "tt0816692", name: "Interstellar", year: 2014, poster: "https://images.metahub.space/poster/medium/tt0816692/img" },
  { id: "tt0245429", name: "Spirited Away", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0245429/img" },
  { id: "tt0114814", name: "The Usual Suspects", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114814/img" },
  { id: "tt0110413", name: "Léon: The Professional", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110413/img" },
  { id: "tt0120737", name: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0120737/img" },
  { id: "tt6751668", name: "Parasite", year: 2019, poster: "https://images.metahub.space/poster/medium/tt6751668/img" },
  { id: "tt0253474", name: "The Pianist", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0253474/img" },
  { id: "tt0172495", name: "Gladiator", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0172495/img" },
  { id: "tt0482571", name: "The Prestige", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0482571/img" },
  { id: "tt0110357", name: "The Lion King", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110357/img" },
  { id: "tt0054215", name: "Psycho", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0054215/img" },
  { id: "tt0034583", name: "Casablanca", year: 1942, poster: "https://images.metahub.space/poster/medium/tt0034583/img" },
  { id: "tt0095765", name: "Cinema Paradiso", year: 1988, poster: "https://images.metahub.space/poster/medium/tt0095765/img" },
  { id: "tt0082971", name: "Raiders of the Lost Ark", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082971/img" },
  { id: "tt0047396", name: "Rear Window", year: 1954, poster: "https://images.metahub.space/poster/medium/tt0047396/img" },
  { id: "tt0120586", name: "American History X", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0120586/img" },
  { id: "tt2582802", name: "Whiplash", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2582802/img" },
  { id: "tt0405094", name: "The Lives of Others", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0405094/img" }
];

const bestDirectors = [
  { id: "tt0062622", name: "2001: A Space Odyssey (Stanley Kubrick)", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0062622/img" },
  { id: "tt0081505", name: "The Shining (Stanley Kubrick)", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0081505/img" },
  { id: "tt0057012", name: "Dr. Strangelove (Stanley Kubrick)", year: 1964, poster: "https://images.metahub.space/poster/medium/tt0057012/img" },
  { id: "tt0108052", name: "Schindler's List (Steven Spielberg)", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0108052/img" },
  { id: "tt0073195", name: "Jaws (Steven Spielberg)", year: 1975, poster: "https://images.metahub.space/poster/medium/tt0073195/img" },
  { id: "tt0082971", name: "Raiders of the Lost Ark (Steven Spielberg)", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082971/img" },
  { id: "tt0107290", name: "Jurassic Park (Steven Spielberg)", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0107290/img" },
  { id: "tt0099685", name: "Goodfellas (Martin Scorsese)", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0099685/img" },
  { id: "tt0075314", name: "Taxi Driver (Martin Scorsese)", year: 1976, poster: "https://images.metahub.space/poster/medium/tt0075314/img" },
  { id: "tt0081398", name: "Raging Bull (Martin Scorsese)", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0081398/img" },
  { id: "tt0407887", name: "The Departed (Martin Scorsese)", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0407887/img" },
  { id: "tt1375666", name: "Inception (Christopher Nolan)", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1375666/img" },
  { id: "tt0816692", name: "Interstellar (Christopher Nolan)", year: 2014, poster: "https://images.metahub.space/poster/medium/tt0816692/img" },
  { id: "tt0468569", name: "The Dark Knight (Christopher Nolan)", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0468569/img" },
  { id: "tt0482571", name: "The Prestige (Christopher Nolan)", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0482571/img" },
  { id: "tt0110912", name: "Pulp Fiction (Quentin Tarantino)", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0110912/img" },
  { id: "tt0105236", name: "Reservoir Dogs (Quentin Tarantino)", year: 1992, poster: "https://images.metahub.space/poster/medium/tt0105236/img" },
  { id: "tt0361748", name: "Inglourious Basterds (Quentin Tarantino)", year: 2009, poster: "https://images.metahub.space/poster/medium/tt0361748/img" },
  { id: "tt1853728", name: "Django Unchained (Quentin Tarantino)", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1853728/img" },
  { id: "tt0054215", name: "Psycho (Alfred Hitchcock)", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0054215/img" },
  { id: "tt0052357", name: "Vertigo (Alfred Hitchcock)", year: 1958, poster: "https://images.metahub.space/poster/medium/tt0052357/img" },
  { id: "tt0047396", name: "Rear Window (Alfred Hitchcock)", year: 1954, poster: "https://images.metahub.space/poster/medium/tt0047396/img" },
  { id: "tt0053125", name: "North by Northwest (Alfred Hitchcock)", year: 1959, poster: "https://images.metahub.space/poster/medium/tt0053125/img" },
  { id: "tt0137523", name: "Fight Club (David Fincher)", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0137523/img" },
  { id: "tt0114369", name: "Se7en (David Fincher)", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114369/img" },
  { id: "tt0443706", name: "Zodiac (David Fincher)", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0443706/img" },
  { id: "tt1285016", name: "The Social Network (David Fincher)", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1285016/img" },
  { id: "tt0068646", name: "The Godfather (Francis Ford Coppola)", year: 1972, poster: "https://images.metahub.space/poster/medium/tt0068646/img" },
  { id: "tt0078788", name: "Apocalypse Now (Francis Ford Coppola)", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0078788/img" },
  { id: "tt0047478", name: "Seven Samurai (Akira Kurosawa)", year: 1954, poster: "https://images.metahub.space/poster/medium/tt0047478/img" },
  { id: "tt0042876", name: "Rashomon (Akira Kurosawa)", year: 1950, poster: "https://images.metahub.space/poster/medium/tt0042876/img" },
  { id: "tt0078748", name: "Alien (Ridley Scott)", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0078748/img" },
  { id: "tt0083658", name: "Blade Runner (Ridley Scott)", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083658/img" },
  { id: "tt0172495", name: "Gladiator (Ridley Scott)", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0172495/img" },
  { id: "tt2543164", name: "Arrival (Denis Villeneuve)", year: 2016, poster: "https://images.metahub.space/poster/medium/tt2543164/img" },
  { id: "tt1856101", name: "Blade Runner 2049 (Denis Villeneuve)", year: 2017, poster: "https://images.metahub.space/poster/medium/tt1856101/img" },
  { id: "tt1160419", name: "Dune (Denis Villeneuve)", year: 2021, poster: "https://images.metahub.space/poster/medium/tt1160419/img" },
  { id: "tt0103064", name: "Terminator 2: Judgment Day (James Cameron)", year: 1991, poster: "https://images.metahub.space/poster/medium/tt0103064/img" },
  { id: "tt0090605", name: "Aliens (James Cameron)", year: 1986, poster: "https://images.metahub.space/poster/medium/tt0090605/img" },
  { id: "tt0120338", name: "Titanic (James Cameron)", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0120338/img" },
  { id: "tt6751668", name: "Parasite (Bong Joon-ho)", year: 2019, poster: "https://images.metahub.space/poster/medium/tt6751668/img" },
  { id: "tt0353969", name: "Memories of Murder (Bong Joon-ho)", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0353969/img" },
  { id: "tt0245429", name: "Spirited Away (Hayao Miyazaki)", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0245429/img" },
  { id: "tt0119698", name: "Princess Mononoke (Hayao Miyazaki)", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0119698/img" },
  { id: "tt0469494", name: "There Will Be Blood (Paul Thomas Anderson)", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0469494/img" },
  { id: "tt0116282", name: "Fargo (Coen Brothers)", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0116282/img" },
  { id: "tt0477348", name: "No Country for Old Men (Coen Brothers)", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0477348/img" },
  { id: "tt0118715", name: "The Big Lebowski (Coen Brothers)", year: 1998, poster: "https://images.metahub.space/poster/medium/tt0118715/img" },
  { id: "tt2278388", name: "The Grand Budapest Hotel (Wes Anderson)", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2278388/img" },
  { id: "tt0033467", name: "Citizen Kane (Orson Welles)", year: 1941, poster: "https://images.metahub.space/poster/medium/tt0033467/img" },
  { id: "tt0064116", name: "Once Upon a Time in the West (Sergio Leone)", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0064116/img" },
  { id: "tt0120737", name: "The Fellowship of the Ring (Peter Jackson)", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0120737/img" }
];

const twistEndings = [
  { id: "tt0167404", name: "The Sixth Sense", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0167404/img" },
  { id: "tt0114814", name: "The Usual Suspects", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114814/img" },
  { id: "tt0137523", name: "Fight Club", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0137523/img" },
  { id: "tt0114369", name: "Se7en", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0114369/img" },
  { id: "tt1130884", name: "Shutter Island", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1130884/img" },
  { id: "tt0482571", name: "The Prestige", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0482571/img" },
  { id: "tt0209144", name: "Memento", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0209144/img" },
  { id: "tt0063442", name: "Planet of the Apes", year: 1968, poster: "https://images.metahub.space/poster/medium/tt0063442/img" },
  { id: "tt0054215", name: "Psycho", year: 1960, poster: "https://images.metahub.space/poster/medium/tt0054215/img" },
  { id: "tt0230600", name: "The Others", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0230600/img" },
  { id: "tt0364569", name: "Oldboy", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0364569/img" },
  { id: "tt2267998", name: "Gone Girl", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2267998/img" },
  { id: "tt0309698", name: "Identity", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0309698/img" },
  { id: "tt0117381", name: "Primal Fear", year: 1996, poster: "https://images.metahub.space/poster/medium/tt0117381/img" },
  { id: "tt2543164", name: "Arrival", year: 2016, poster: "https://images.metahub.space/poster/medium/tt2543164/img" },
  { id: "tt0947798", name: "Black Swan", year: 2010, poster: "https://images.metahub.space/poster/medium/tt0947798/img" },
  { id: "tt1375666", name: "Inception", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1375666/img" },
  { id: "tt0080684", name: "Star Wars: The Empire Strikes Back", year: 1980, poster: "https://images.metahub.space/poster/medium/tt0080684/img" },
  { id: "tt5052448", name: "Get Out", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5052448/img" },
  { id: "tt4972582", name: "Split", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4972582/img" },
  { id: "tt0470752", name: "Ex Machina", year: 2014, poster: "https://images.metahub.space/poster/medium/tt0470752/img" },
  { id: "tt0387564", name: "Saw", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0387564/img" },
  { id: "tt0166924", name: "Mulholland Drive", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0166924/img" },
  { id: "tt0259711", name: "Vanilla Sky", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0259711/img" },
  { id: "tt0368447", name: "The Village", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0368447/img" },
  { id: "tt0217869", name: "Unbreakable", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0217869/img" },
  { id: "tt0071315", name: "Chinatown", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0071315/img" },
  { id: "tt0246578", name: "Donnie Darko", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0246578/img" },
  { id: "tt0783233", name: "Atonement", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0783233/img" },
  { id: "tt0268978", name: "A Beautiful Mind", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0268978/img" },
  { id: "tt0070723", name: "Soylent Green", year: 1973, poster: "https://images.metahub.space/poster/medium/tt0070723/img" },
  { id: "tt0046911", name: "Les Diaboliques", year: 1955, poster: "https://images.metahub.space/poster/medium/tt0046911/img" },
  { id: "tt0092563", name: "Angel Heart", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092563/img" },
  { id: "tt0425210", name: "Lucky Number Slevin", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0425210/img" },
  { id: "tt0119174", name: "The Game", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0119174/img" },
  { id: "tt7784604", name: "Hereditary", year: 2018, poster: "https://images.metahub.space/poster/medium/tt7784604/img" }
];

const marvelMovies = [
  { id: "tt0371746", name: "Iron Man", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0371746/img" },
  { id: "tt0800080", name: "The Incredible Hulk", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0800080/img" },
  { id: "tt1228705", name: "Iron Man 2", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1228705/img" },
  { id: "tt0800369", name: "Thor", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0800369/img" },
  { id: "tt0458339", name: "Captain America: The First Avenger", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0458339/img" },
  { id: "tt0848228", name: "The Avengers", year: 2012, poster: "https://images.metahub.space/poster/medium/tt0848228/img" },
  { id: "tt1300854", name: "Iron Man 3", year: 2013, poster: "https://images.metahub.space/poster/medium/tt1300854/img" },
  { id: "tt1981115", name: "Thor: The Dark World", year: 2013, poster: "https://images.metahub.space/poster/medium/tt1981115/img" },
  { id: "tt1843866", name: "Captain America: The Winter Soldier", year: 2014, poster: "https://images.metahub.space/poster/medium/tt1843866/img" },
  { id: "tt2015381", name: "Guardians of the Galaxy", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2015381/img" },
  { id: "tt2395427", name: "Avengers: Age of Ultron", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2395427/img" },
  { id: "tt0478970", name: "Ant-Man", year: 2015, poster: "https://images.metahub.space/poster/medium/tt0478970/img" },
  { id: "tt3498820", name: "Captain America: Civil War", year: 2016, poster: "https://images.metahub.space/poster/medium/tt3498820/img" },
  { id: "tt1211837", name: "Doctor Strange", year: 2016, poster: "https://images.metahub.space/poster/medium/tt1211837/img" },
  { id: "tt3896198", name: "Guardians of the Galaxy Vol. 2", year: 2017, poster: "https://images.metahub.space/poster/medium/tt3896198/img" },
  { id: "tt2250912", name: "Spider-Man: Homecoming", year: 2017, poster: "https://images.metahub.space/poster/medium/tt2250912/img" },
  { id: "tt3501632", name: "Thor: Ragnarok", year: 2017, poster: "https://images.metahub.space/poster/medium/tt3501632/img" },
  { id: "tt1825683", name: "Black Panther", year: 2018, poster: "https://images.metahub.space/poster/medium/tt1825683/img" },
  { id: "tt4154756", name: "Avengers: Infinity War", year: 2018, poster: "https://images.metahub.space/poster/medium/tt4154756/img" },
  { id: "tt5095030", name: "Ant-Man and the Wasp", year: 2018, poster: "https://images.metahub.space/poster/medium/tt5095030/img" },
  { id: "tt4154664", name: "Captain Marvel", year: 2019, poster: "https://images.metahub.space/poster/medium/tt4154664/img" },
  { id: "tt4154796", name: "Avengers: Endgame", year: 2019, poster: "https://images.metahub.space/poster/medium/tt4154796/img" },
  { id: "tt6320628", name: "Spider-Man: Far From Home", year: 2019, poster: "https://images.metahub.space/poster/medium/tt6320628/img" },
  { id: "tt3480822", name: "Black Widow", year: 2021, poster: "https://images.metahub.space/poster/medium/tt3480822/img" },
  { id: "tt9376612", name: "Shang-Chi and the Legend of the Ten Rings", year: 2021, poster: "https://images.metahub.space/poster/medium/tt9376612/img" },
  { id: "tt9032400", name: "Eternals", year: 2021, poster: "https://images.metahub.space/poster/medium/tt9032400/img" },
  { id: "tt10872600", name: "Spider-Man: No Way Home", year: 2021, poster: "https://images.metahub.space/poster/medium/tt10872600/img" },
  { id: "tt9419884", name: "Doctor Strange in the Multiverse of Madness", year: 2022, poster: "https://images.metahub.space/poster/medium/tt9419884/img" },
  { id: "tt10648342", name: "Thor: Love and Thunder", year: 2022, poster: "https://images.metahub.space/poster/medium/tt10648342/img" },
  { id: "tt9114286", name: "Black Panther: Wakanda Forever", year: 2022, poster: "https://images.metahub.space/poster/medium/tt9114286/img" },
  { id: "tt10954600", name: "Ant-Man and the Wasp: Quantumania", year: 2023, poster: "https://images.metahub.space/poster/medium/tt10954600/img" },
  { id: "tt6791350", name: "Guardians of the Galaxy Vol. 3", year: 2023, poster: "https://images.metahub.space/poster/medium/tt6791350/img" },
  { id: "tt10676048", name: "The Marvels", year: 2023, poster: "https://images.metahub.space/poster/medium/tt10676048/img" },
  { id: "tt6263850", name: "Deadpool & Wolverine", year: 2024, poster: "https://images.metahub.space/poster/medium/tt6263850/img" },
  { id: "tt14513804", name: "Captain America: Brave New World", year: 2025, poster: "https://images.metahub.space/poster/medium/tt14513804/img" },
  { id: "tt20969586", name: "Thunderbolts*", year: 2025, poster: "https://images.metahub.space/poster/medium/tt20969586/img" },
  { id: "tt10676052", name: "The Fantastic Four: First Steps", year: 2025, poster: "https://images.metahub.space/poster/medium/tt10676052/img" }
];

const topRatedSeries = [
  { id: "tt0903747", name: "Breaking Bad", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0903747/img" },
  { id: "tt0185906", name: "Band of Brothers", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0185906/img" },
  { id: "tt0306414", name: "The Wire", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0306414/img" },
  { id: "tt0417299", name: "Avatar: The Last Airbender", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0417299/img" },
  { id: "tt0141842", name: "The Sopranos", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0141842/img" },
  { id: "tt2395695", name: "Cosmos: A Spacetime Odyssey", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2395695/img" },
  { id: "tt0944947", name: "Game of Thrones", year: 2011, poster: "https://images.metahub.space/poster/medium/tt0944947/img" },
  { id: "tt2861424", name: "Rick and Morty", year: 2013, poster: "https://images.metahub.space/poster/medium/tt2861424/img" },
  { id: "tt3032476", name: "Better Call Saul", year: 2015, poster: "https://images.metahub.space/poster/medium/tt3032476/img" },
  { id: "tt2356777", name: "True Detective", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2356777/img" },
  { id: "tt0098936", name: "Twin Peaks", year: 1990, poster: "https://images.metahub.space/poster/medium/tt0098936/img" },
  { id: "tt0052520", name: "The Twilight Zone", year: 1959, poster: "https://images.metahub.space/poster/medium/tt0052520/img" },
  { id: "tt0098904", name: "Seinfeld", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0098904/img" },
  { id: "tt0108778", name: "Friends", year: 1994, poster: "https://images.metahub.space/poster/medium/tt0108778/img" },
  { id: "tt0386676", name: "The Office", year: 2005, poster: "https://images.metahub.space/poster/medium/tt0386676/img" },
  { id: "tt2802850", name: "Fargo", year: 2014, poster: "https://images.metahub.space/poster/medium/tt2802850/img" },
  { id: "tt4574334", name: "Stranger Things", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4574334/img" },
  { id: "tt7660850", name: "Succession", year: 2018, poster: "https://images.metahub.space/poster/medium/tt7660850/img" },
  { id: "tt3581920", name: "The Last of Us", year: 2023, poster: "https://images.metahub.space/poster/medium/tt3581920/img" },
  { id: "tt0804503", name: "Mad Men", year: 2007, poster: "https://images.metahub.space/poster/medium/tt0804503/img" },
  { id: "tt0367279", name: "Arrested Development", year: 2003, poster: "https://images.metahub.space/poster/medium/tt0367279/img" },
  { id: "tt14452776", name: "The Bear", year: 2022, poster: "https://images.metahub.space/poster/medium/tt14452776/img" },
  { id: "tt11280740", name: "Severance", year: 2022, poster: "https://images.metahub.space/poster/medium/tt11280740/img" },
  { id: "tt2788316", name: "Shōgun", year: 2024, poster: "https://images.metahub.space/poster/medium/tt2788316/img" },
  { id: "tt0096697", name: "The Simpsons", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0096697/img" },
  { id: "tt0412142", name: "House", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0412142/img" },
  { id: "tt0773262", name: "Dexter", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0773262/img" },
  { id: "tt0374463", name: "The Pacific", year: 2010, poster: "https://images.metahub.space/poster/medium/tt0374463/img" },
  { id: "tt5290382", name: "Mindhunter", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5290382/img" },
  { id: "tt0979432", name: "Boardwalk Empire", year: 2010, poster: "https://images.metahub.space/poster/medium/tt0979432/img" },
  { id: "tt8111088", name: "The Mandalorian", year: 2019, poster: "https://images.metahub.space/poster/medium/tt8111088/img" },
  { id: "tt9253284", name: "Andor", year: 2022, poster: "https://images.metahub.space/poster/medium/tt9253284/img" },
  { id: "tt10986410", name: "Ted Lasso", year: 2020, poster: "https://images.metahub.space/poster/medium/tt10986410/img" },
  { id: "tt0121955", name: "South Park", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0121955/img" },
  { id: "tt0106004", name: "Frasier", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0106004/img" },
  { id: "tt0083399", name: "Cheers", year: 1982, poster: "https://images.metahub.space/poster/medium/tt0083399/img" },
  { id: "tt5071412", name: "Ozark", year: 2017, poster: "https://images.metahub.space/poster/medium/tt5071412/img" },
  { id: "tt0475784", name: "Westworld", year: 2016, poster: "https://images.metahub.space/poster/medium/tt0475784/img" },
  { id: "tt4288182", name: "Atlanta", year: 2016, poster: "https://images.metahub.space/poster/medium/tt4288182/img" },
  { id: "tt0264235", name: "Curb Your Enthusiasm", year: 2000, poster: "https://images.metahub.space/poster/medium/tt0264235/img" },
  { id: "tt0200276", name: "The West Wing", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0200276/img" },
  { id: "tt0411008", name: "Lost", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0411008/img" },
  { id: "tt1796960", name: "Homeland", year: 2011, poster: "https://images.metahub.space/poster/medium/tt1796960/img" },
  { id: "tt1489428", name: "Justified", year: 2010, poster: "https://images.metahub.space/poster/medium/tt1489428/img" },
  { id: "tt1266020", name: "Parks and Recreation", year: 2009, poster: "https://images.metahub.space/poster/medium/tt1266020/img" },
  { id: "tt0407362", name: "Battlestar Galactica", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0407362/img" },
  { id: "tt0118276", name: "Buffy the Vampire Slayer", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0118276/img" },
  { id: "tt0106179", name: "The X-Files", year: 1993, poster: "https://images.metahub.space/poster/medium/tt0106179/img" },
  { id: "tt0092455", name: "Star Trek: The Next Generation", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0092455/img" },
  { id: "tt0248654", name: "Six Feet Under", year: 2001, poster: "https://images.metahub.space/poster/medium/tt0248654/img" },
  { id: "tt0348914", name: "Deadwood", year: 2004, poster: "https://images.metahub.space/poster/medium/tt0348914/img" },
  { id: "tt0286486", name: "The Shield", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0286486/img" },
  { id: "tt0758745", name: "Friday Night Lights", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0758745/img" },
  { id: "tt5348176", name: "Barry", year: 2018, poster: "https://images.metahub.space/poster/medium/tt5348176/img" }
];

const bondFilms = [
  { id: "tt0055928", name: "Dr. No", year: 1962, poster: "https://images.metahub.space/poster/medium/tt0055928/img" },
  { id: "tt0057076", name: "From Russia with Love", year: 1963, poster: "https://images.metahub.space/poster/medium/tt0057076/img" },
  { id: "tt0058150", name: "Goldfinger", year: 1964, poster: "https://images.metahub.space/poster/medium/tt0058150/img" },
  { id: "tt0059800", name: "Thunderball", year: 1965, poster: "https://images.metahub.space/poster/medium/tt0059800/img" },
  { id: "tt0062512", name: "You Only Live Twice", year: 1967, poster: "https://images.metahub.space/poster/medium/tt0062512/img" },
  { id: "tt0064757", name: "On Her Majesty's Secret Service", year: 1969, poster: "https://images.metahub.space/poster/medium/tt0064757/img" },
  { id: "tt0067741", name: "Diamonds Are Forever", year: 1971, poster: "https://images.metahub.space/poster/medium/tt0067741/img" },
  { id: "tt0070328", name: "Live and Let Die", year: 1973, poster: "https://images.metahub.space/poster/medium/tt0070328/img" },
  { id: "tt0071807", name: "The Man with the Golden Gun", year: 1974, poster: "https://images.metahub.space/poster/medium/tt0071807/img" },
  { id: "tt0076752", name: "The Spy Who Loved Me", year: 1977, poster: "https://images.metahub.space/poster/medium/tt0076752/img" },
  { id: "tt0079574", name: "Moonraker", year: 1979, poster: "https://images.metahub.space/poster/medium/tt0079574/img" },
  { id: "tt0082398", name: "For Your Eyes Only", year: 1981, poster: "https://images.metahub.space/poster/medium/tt0082398/img" },
  { id: "tt0086034", name: "Octopussy", year: 1983, poster: "https://images.metahub.space/poster/medium/tt0086034/img" },
  { id: "tt0090264", name: "A View to a Kill", year: 1985, poster: "https://images.metahub.space/poster/medium/tt0090264/img" },
  { id: "tt0093428", name: "The Living Daylights", year: 1987, poster: "https://images.metahub.space/poster/medium/tt0093428/img" },
  { id: "tt0097742", name: "Licence to Kill", year: 1989, poster: "https://images.metahub.space/poster/medium/tt0097742/img" },
  { id: "tt0113189", name: "GoldenEye", year: 1995, poster: "https://images.metahub.space/poster/medium/tt0113189/img" },
  { id: "tt0120347", name: "Tomorrow Never Dies", year: 1997, poster: "https://images.metahub.space/poster/medium/tt0120347/img" },
  { id: "tt0143145", name: "The World Is Not Enough", year: 1999, poster: "https://images.metahub.space/poster/medium/tt0143145/img" },
  { id: "tt0246460", name: "Die Another Day", year: 2002, poster: "https://images.metahub.space/poster/medium/tt0246460/img" },
  { id: "tt0381061", name: "Casino Royale", year: 2006, poster: "https://images.metahub.space/poster/medium/tt0381061/img" },
  { id: "tt0830515", name: "Quantum of Solace", year: 2008, poster: "https://images.metahub.space/poster/medium/tt0830515/img" },
  { id: "tt1074638", name: "Skyfall", year: 2012, poster: "https://images.metahub.space/poster/medium/tt1074638/img" },
  { id: "tt2379713", name: "Spectre", year: 2015, poster: "https://images.metahub.space/poster/medium/tt2379713/img" },
  { id: "tt2382320", name: "No Time to Die", year: 2021, poster: "https://images.metahub.space/poster/medium/tt2382320/img" },
  { id: "tt0061452", name: "Casino Royale (1967)", year: 1967, poster: "https://images.metahub.space/poster/medium/tt0061452/img" },
  { id: "tt0086006", name: "Never Say Never Again", year: 1983, poster: "https://images.metahub.space/poster/medium/tt0086006/img" }
];

// Helper to build meta objects from classic lists
function buildMeta(item, type) {
  return {
    id: item.id,
    type,
    name: item.name,
    year: item.year,
    poster: item.poster,
    background: item.poster
  };
}

const builder = new addonBuilder(manifest);

// ── CATALOG ────────────────────────────────────────────────────────────
builder.defineCatalogHandler(async ({ type, id, extra }) => {
  const skip = parseInt((extra && extra.skip) || 0);
  const PAGE = 40;

  // Internet Archive public domain movies
  if (type === "movie" && id === "falcon-public-domain") {
    const search = extra && extra.search;
    const rows = 20;
    try {
      let url;
      if (search) {
        url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(search)}+AND+mediatype:movies+AND+licenseurl:*creativecommons*&fl[]=identifier,title,description,year,creator,subject&rows=${rows}&page=1&output=json`;
      } else {
        const page = Math.floor(skip / rows) + 1;
        url = `https://archive.org/advancedsearch.php?q=mediatype:movies+AND+subject:feature+film+AND+licenseurl:*creativecommons*&fl[]=identifier,title,description,year,creator,subject&rows=${rows}&page=${page}&output=json`;
      }
      const res = await axios.get(url, { timeout: 10000 });
      const docs = res.data.response.docs;
      const metas = docs.filter(d => d.identifier && d.title).map(d => ({
        id: `falcon:${d.identifier}`,
        type: "movie",
        name: d.title,
        year: d.year ? parseInt(d.year) : undefined,
        description: d.description || "",
        poster: `https://archive.org/services/img/${d.identifier}`,
        background: `https://archive.org/services/img/${d.identifier}`,
        director: d.creator ? [d.creator] : []
      }));
      return { metas };
    } catch (e) {
      console.error("Catalog error:", e.message);
      return { metas: [] };
    }
  }

  // 80s & 90s classics
  if (type === "movie" && id === "falcon-classics-80s90s") {
    return { metas: classics80s90s.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // 2000s classics
  if (type === "movie" && id === "falcon-classics-2000s") {
    return { metas: classics2000s.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Horror
  if (type === "movie" && id === "falcon-horror") {
    return { metas: horror.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Classic TV series
  if (type === "series" && id === "falcon-series-80s90s") {
    return { metas: classicSeries.slice(skip, skip + PAGE).map(m => buildMeta(m, "series")) };
  }

  // Drama
  if (type === "series" && id === "falcon-drama") {
    return { metas: dramaSeries.slice(skip, skip + PAGE).map(m => buildMeta(m, "series")) };
  }

  // Comedy
  if (type === "series" && id === "falcon-comedy") {
    return { metas: comedySeries.slice(skip, skip + PAGE).map(m => buildMeta(m, "series")) };
  }

  // Best Picture Winners
  if (type === "movie" && id === "falcon-best-picture") {
    return { metas: bestPictureWinners.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Award-Winning Drama Series
  if (type === "series" && id === "falcon-award-drama") {
    return { metas: awardDramaSeries.slice(skip, skip + PAGE).map(m => buildMeta(m, "series")) };
  }

  // Sci-Fi & Space
  if (type === "movie" && id === "falcon-scifi") {
    return { metas: sciFi.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Action & Thriller
  if (type === "movie" && id === "falcon-action-thriller") {
    return { metas: actionThriller.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Animated & Family
  if (type === "movie" && id === "falcon-animated-family") {
    return { metas: animatedFamily.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Romance & Rom-Coms
  if (type === "movie" && id === "falcon-romance") {
    return { metas: romanceRomCom.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Crime & Gangster
  if (type === "movie" && id === "falcon-crime-gangster") {
    return { metas: crimeGangster.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Western
  if (type === "movie" && id === "falcon-western") {
    return { metas: western.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Superhero
  if (type === "movie" && id === "falcon-superhero") {
    return { metas: superhero.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  // Documentaries
  if (type === "movie" && id === "falcon-documentaries") {
    return { metas: documentaries.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  if (type === "movie" && id === "falcon-top-rated") {
    return { metas: topRatedMovies.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  if (type === "movie" && id === "falcon-best-directors") {
    return { metas: bestDirectors.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  if (type === "movie" && id === "falcon-twist-endings") {
    return { metas: twistEndings.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  if (type === "movie" && id === "falcon-marvel") {
    return { metas: marvelMovies.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  if (type === "series" && id === "falcon-top-rated-tv") {
    return { metas: topRatedSeries.slice(skip, skip + PAGE).map(m => buildMeta(m, "series")) };
  }

  if (type === "movie" && id === "falcon-bond") {
    return { metas: bondFilms.slice(skip, skip + PAGE).map(m => buildMeta(m, "movie")) };
  }

  return { metas: [] };
});

// ── META ─────────────────────────────────────────────────────────────
builder.defineMetaHandler(async ({ type, id }) => {
  // Classic content — use IMDB id directly
  if (id.startsWith("tt")) {
    const allMovies = [...classics80s90s, ...classics2000s, ...horror, ...bestPictureWinners, ...sciFi, ...actionThriller, ...animatedFamily, ...romanceRomCom, ...crimeGangster, ...western, ...superhero, ...documentaries, ...topRatedMovies, ...bestDirectors, ...twistEndings, ...marvelMovies, ...bondFilms];
    const allSeries = [...classicSeries, ...dramaSeries, ...comedySeries, ...awardDramaSeries, ...topRatedSeries];
    const all = type === "series" ? allSeries : allMovies;
    const item = all.find(m => m.id === id);
    if (item) return { meta: buildMeta(item, type) };
    // Not in our list but valid tt id — return basic meta so Cinemeta can fill it
    return { meta: { id, type, name: id } };
  }

  // Internet Archive content
  if (type !== "movie" || !id.startsWith("falcon:")) return { meta: null };
  const identifier = id.replace("falcon:", "");
  try {
    const res = await axios.get(`https://archive.org/metadata/${identifier}`, { timeout: 10000 });
    const data = res.data;
    const meta = data.metadata || {};
    return {
      meta: {
        id,
        type: "movie",
        name: Array.isArray(meta.title) ? meta.title[0] : (meta.title || identifier),
        year: meta.year ? parseInt(meta.year) : undefined,
        description: Array.isArray(meta.description) ? meta.description[0] : (meta.description || ""),
        poster: `https://archive.org/services/img/${identifier}`,
        background: `https://archive.org/services/img/${identifier}`,
        director: meta.creator ? (Array.isArray(meta.creator) ? meta.creator : [meta.creator]) : []
      }
    };
  } catch (e) {
    console.error("Meta error:", e.message);
    return { meta: null };
  }
});

// ── STREAMS ───────────────────────────────────────────────────────────
builder.defineStreamHandler(async ({ type, id }) => {
  // Classic IMDB content — no direct streams, let other addons handle it
  if (id.startsWith("tt")) return { streams: [] };

  // Internet Archive streams
  if (type !== "movie" || !id.startsWith("falcon:")) return { streams: [] };
  const identifier = id.replace("falcon:", "");
  try {
    const res = await axios.get(`https://archive.org/metadata/${identifier}`, { timeout: 10000 });
    const files = res.data.files || [];
    const priority = [".mp4", ".ogv", ".avi", ".mkv"];
    const videoFiles = files
      .filter(f => priority.some(ext => f.name.toLowerCase().endsWith(ext)))
      .sort((a, b) => {
        const ai = priority.findIndex(ext => a.name.toLowerCase().endsWith(ext));
        const bi = priority.findIndex(ext => b.name.toLowerCase().endsWith(ext));
        return ai - bi;
      });
    const streams = videoFiles.slice(0, 3).map(f => ({
      title: `Falcon – ${f.name}`,
      url: `https://archive.org/download/${identifier}/${encodeURIComponent(f.name)}`
    }));
    return { streams };
  } catch (e) {
    console.error("Stream error:", e.message);
    return { streams: [] };
  }
});

// ── SERVE ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port: PORT });
console.log(`🦅 Falcon addon running on port ${PORT}`);
