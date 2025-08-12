const mongoose = require('mongoose');
const Movie = require('./models/Movie');

mongoose.connect('mongodb://localhost:27017/soundofcinema', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected for seeding'))
  .catch((err) => console.error('MongoDB connection error:', err));

const mockMovies = [
  {
    id: '1',
    title: 'The Shawshank Redemption',
    genre: 'Drama',
    imdbRating: 9.3,
    synopsis: 'Two imprisoned men bond over a number of years...',
    poster: '/assets/Images/TheShawShankRedemption.jpg',
  },
    {
    id: '2',
    title: 'The Godfather',
    genre: 'Crime',
    imdbRating: 9.2,
    synopsis: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    poster: '/assets/Images/TheGodfather.jpg'
  },
  {
    id: '3',
    title: 'The Dark Knight',
    genre: 'Action',
    imdbRating: 9.0,
    synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster: '/assets/Images/TheDarkKnight.jpg'
  },
  {
    id: '4',
    title: 'The Godfather Part II',
    genre: 'Crime',
    imdbRating: 9.0,
    synopsis: 'The early life and career of Vito Corleone in 1920s New York is portrayed, while his son Michael expands and tightens his grip on the family crime syndicate.',
    poster: '/assets/Images/TheGodfatherPartII.jpg'
  },
  {
    id: '5',
    title: '12 Angry Men',
    genre: 'Crime',
    imdbRating: 9.0,
    synopsis: 'A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.',
    poster: '/assets/Images/12AngryMen.jpg'
  },
  {
    id: '6',
    title: 'The Lord of the Rings: The Return of the King',
    genre: 'Adventure',
    imdbRating: 9.0,
    synopsis: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
    poster: '/assets/Images/TheLordOfTheRingsTheReturnOfTheKing.jpg'
  },
  {
    id: '7',
    title: "Schindler's List",
    genre: 'Biography',
    imdbRating: 9.0,
    synopsis: 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.',
    poster: '/assets/Images/SchindlersList.jpg'
  },
  {
    id: '8',
    title: 'Pulp Fiction',
    genre: 'Crime',
    imdbRating: 8.9,
    synopsis: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    poster: '/assets/Images/PulpFiction.jpg'
  },
  {
    id: '9',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    genre: 'Adventure',
    imdbRating: 8.9,
    synopsis: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
    poster: '/assets/Images/TheLordOfTheRingsTheFellowshipOfTheRing.jpg'
  },
  {
    id: '10',
    title: 'The Good, the Bad and the Ugly',
    genre: 'Western',
    imdbRating: 8.8,
    synopsis: 'A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.',
    poster: '/assets/Images/TheGoodTheBadAndTheUgly.jpg'
  },
  {
    id: '11',
    title: 'Forrest Gump',
    genre: 'Drama',
    imdbRating: 8.8,
    synopsis: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal, and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    poster: '/assets/Images/ForestGump.jpg'
  },
  {
    id: '12',
    title: 'The Lord of the Rings: The Two Towers',
    genre: 'Fantasy',
    imdbRating: 8.8,
    synopsis: "While Frodo and Sam edge closer to Mordor with the help of the shifty Gollum, the divided fellowship makes a stand against Sauron's new ally, Saruman, and his hordes of Isengard.",
    poster: '/assets/Images/TheTwoTowers.jpg'
  },
  {
    id: '13',
    title: 'Fight Club',
    genre: 'Drama',
    imdbRating: 8.8,
    synopsis: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.',
    poster: '/assets/Images/FightClub.jpg'
  },
  {
    id: '14',
    title: 'Inception',
    genre: 'Sci-Fi',
    imdbRating: 8.8,
    synopsis: "A thief who enters the dreams of others to steal their secrets from their subconscious is given a chance to have his past crimes forgiven if he can implant an idea into someone's mind.",
    poster: '/assets/Images/Inception.jpg'
  },
  {
    id: '15',
    title: 'Star Wars: Episode V - The Empire Strikes Back',
    genre: 'Sci-Fi',
    imdbRating: 8.7,
    synopsis: 'After the Rebels are overpowered by the Empire on the ice planet Hoth, Luke Skywalker begins his Jedi training with Yoda while his friends are pursued by Darth Vader.',
    poster: '/assets/Images/TheEmpireStrikesBack.jpg'
  },
  {
    id: '16',
    title: 'The Matrix',
    genre: 'Sci-Fi',
    imdbRating: 8.7,
    synopsis: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    poster: '/assets/Images/TheMatrix.jpg'
  },
  {
    id: '17',
    title: 'Goodfellas',
    genre: 'Crime',
    imdbRating: 8.7,
    synopsis: 'The story of Henry Hill and his life in the mafia, covering his relationship with his wife Karen Hill and his mob partners.',
    poster: '/assets/Images/Goodfelas.jpg'
  },
  {
    id: '18',
    title: "One Flew Over the Cuckoo's Nest",
    genre: 'Drama',
    imdbRating: 8.7,
    synopsis: 'A criminal pleads insanity and is admitted to a mental institution, where he rebels against the oppressive nurse and rallies up the scared patients.',
    poster: '/assets/Images/CuckoosNest.jpg'
  },
  {
    id: '19',
    title: 'Interstellar',
    genre: 'Sci-Fi',
    imdbRating: 8.7,
    synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: '/assets/Images/Interstellar.jpg'
  },
  {
    id: '20',
    title: 'Se7en',
    genre: 'Crime',
    imdbRating: 8.6,
    synopsis: 'Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.',
    poster: '/assets/Images/Se7en.jpg'
  },
  {
    id: '21',
    title: "It's a Wonderful Life",
    genre: 'Drama',
    imdbRating: 8.6,
    synopsis: 'An angel is sent from Heaven to help a desperately frustrated businessman by showing him what life would have been like if he had never existed.',
    poster: '/assets/Images/WonderfulLife.jpg'
  },
  {
    id: '22',
    title: 'Seven Samurai',
    genre: 'Action',
    imdbRating: 8.6,
    synopsis: 'A poor village under attack by bandits recruits seven unemployed samurai to help them defend themselves.',
    poster: '/assets/Images/SevenSamurai.jpg'
  },
  {
    id: '23',
    title: 'The Silence of the Lambs',
    genre: 'Crime',
    imdbRating: 8.6,
    synopsis: 'A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer to catch another serial killer, who skins his victims.',
    poster: '/assets/Images/Silence.jpg'
  },
  {
    id: '24',
    title: 'Saving Private Ryan',
    genre: 'Drama',
    imdbRating: 8.6,
    synopsis: 'Following the Normandy landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper whose brothers have been killed in action.',
    poster: '/assets/Images/SavingPrivateRyan.jpg'
  },
  {
    id: '25',
    title: 'City of God',
    genre: 'Crime',
    imdbRating: 8.6,
    synopsis: "In the slums of Rio, two kids' paths diverge as one struggles to become a photographer and the other a kingpin.",
    poster: '/assets/Images/CityOfGod.jpg'
  },
  {
    id: '26',
    title: 'The Green Mile',
    genre: 'Crime',
    imdbRating: 8.6,
    synopsis: 'The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.',
    poster: '/assets/Images/TheGreenMile.jpg'
  },
  {
    id: '27',
    title: 'Life is Beautiful',
    genre: 'Comedy',
    imdbRating: 8.6,
    synopsis: 'When an open-minded Jewish librarian and his son become victims of the Holocaust, he uses a perfect mixture of will, humor, and imagination to protect his son from the dangers around their camp.',
    poster: '/assets/Images/LikeisBeautiful.jpg'
  },
  {
    id: '28',
    title: 'Terminator 2: Judgment Day',
    genre: 'Action',
    imdbRating: 8.6,
    synopsis: 'A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her teenage son, John Connor, from a more advanced and powerful cyborg.',
    poster: '/assets/Images/Terminator2.jpg'
  },
  {
    id: '29',
    title: 'Star Wars: Episode IV - A New Hope',
    genre: 'Action',
    imdbRating: 8.6,
    synopsis: "Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire's world-destroying battle station, while also attempting to rescue Princess Leia from the mysterious Darth Vader.",
    poster: '/assets/Images/Starwars4.jpg'
  },
  {
    id: '30',
    title: 'Back to the Future',
    genre: 'Time Travel',
    imdbRating: 8.5,
    synopsis: 'Marty McFly, a 17-year-old high school student, is accidentally sent 30 years into the past in a time-traveling DeLorean invented by his eccentric scientist friend Dr. Emmett Brown.',
    poster: '/assets/Images/BackToTheFuture.jpg'
  },
  {
    id: '31',
    title: 'Spirited Away',
    genre: 'Anime',
    imdbRating: 8.6,
    synopsis: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches and spirits, and where humans are changed into beasts.",
    poster: '/assets/Images/SpiritedAway.jpg'
  },
  {
    id: '32',
    title: 'The Pianist',
    genre: 'Tragedy',
    imdbRating: 8.5,
    synopsis: 'A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II.',
    poster: '/assets/Images/ThePianist.jpg'
  },
  {
    id: '33',
    title: 'Gladiator',
    genre: 'Drama',
    imdbRating: 8.5,
    synopsis: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
    poster: '/assets/Images/Gladiator.jpg'
  },
  {
    id: '34',
    title: 'Parasite',
    genre: 'Thriller',
    imdbRating: 8.6,
    synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    poster: '/assets/Images/Parasite.jpg'
  },
  {
    id: '35',
    title: 'Psycho',
    genre: 'Horror',
    imdbRating: 8.5,
    synopsis: "A Phoenix secretary embezzles $40,000 from her employer's client, goes on the run, and checks into a remote motel run by a young man under the domination of his mother.",
    poster: '/assets/Images/Psycho.jpg'
  },
  {
    id: '36',
    title: 'The Lion King',
    genre: 'Fantasy',
    imdbRating: 8.5,
    synopsis: "A Lion cub crown prince is tricked by a treacherous uncle into thinking he caused his father's death and flees into exile in despair, only to learn in adulthood his identity and his responsibilities.",
    poster: '/assets/Images/TheLionKing.jpg'
  },
  {
    id: '37',
    title: 'Grave of the Fireflies',
    genre: 'Animation',
    imdbRating: 8.5,
    synopsis: 'A teenager is charged with the care of his younger sister after an Allied firebombing during World War II destroys their home and kills their mother.',
    poster: '/assets/Images/GraveFireflies.jpg'
  },
  {
    id: '38',
    title: 'The Departed',
    genre: 'Thriller',
    imdbRating: 8.5,
    synopsis: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.',
    poster: '/assets/Images/TheDeparted.jpg'
  },
  {
    id: '39',
    title: 'Whiplash',
    genre: 'Drama',
    imdbRating: 8.5,
    synopsis: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    poster: '/assets/Images/Whiplash.jpg'
  },
  {
    id: '40',
    title: 'Harakiri',
    genre: 'Drama',
    imdbRating: 8.5,
    synopsis: "When a ronin requesting seppuku at a feudal lord's palace is told of the brutal suicide of another ronin who previously visited, he reveals how their pasts are intertwined - and in doing so challenges the clan's integrity.",
    poster: '/assets/Images/Harakiri.jpg'
  },
  {
    id: '41',
    title: 'American History X',
    genre: 'Crime',
    imdbRating: 8.5,
    synopsis: 'A former neo-Nazi skinhead tries to prevent his younger brother from following the same path of hate that led him to prison.',
    poster: '/assets/Images/AmericanHistory.jpg'
  },
  {
    id: '42',
    title: 'The Prestige',
    genre: 'Mystery',
    imdbRating: 8.5,
    synopsis: 'After a tragic accident, two rival magicians compete to create the ultimate illusion while sacrificing everything they hold dear.',
    poster: '/assets/Images/Prestige.jpg'
  },
  {
    id: '43',
    title: 'Léon: The Professional',
    genre: 'Crime',
    imdbRating: 8.5,
    synopsis: 'A professional assassin reluctantly takes in a 12-year-old girl after her family is murdered, forming an unlikely bond while training her in his deadly trade.',
    poster: '/assets/Images/Leon.jpg'
  },
  {
    id: '44',
    title: 'Spider-Man: Across the Spider-Verse',
    genre: 'Superhero',
    imdbRating: 8.5,
    synopsis: 'Miles Morales embarks on a multiversal adventure with Gwen Stacy and a new team of Spider-People to stop a powerful new villain from destroying the fabric of reality.',
    poster: '/assets/Images/ATSV.jpg'
  },
  {
    id: '45',
    title: 'Casablanca',
    genre: 'Drama',
    imdbRating: 8.5,
    synopsis: 'A cynical nightclub owner in Casablanca is forced to choose between his love for an old flame and helping her fugitive husband escape the Nazis.',
    poster: '/assets/Images/Casa.jpg'
  },
  {
    id: '46',
    title: 'The Usual Suspects',
    genre: 'Crime',
    imdbRating: 8.5,
    synopsis: 'A small-time con man tells a twisted tale of a heist gone wrong and the mysterious crime lord known as Keyser Söze.',
    poster: '/assets/Images/UsualSuspects.jpg'
  },
  {
    id: '47',
    title: 'The Intouchables',
    genre: 'Comedy',
    imdbRating: 8.5,
    synopsis: 'An aristocrat who becomes a quadriplegic after an accident hires an unlikely caregiver, leading to a heartwarming and humorous friendship.',
    poster: '/assets/Images/Intouchables.jpg'
  },
  {
    id: '48',
    title: 'Cinema Paradiso',
    genre: 'Romance',
    imdbRating: 8.5,
    synopsis: 'A filmmaker recalls his childhood and the deep bond he shared with the projectionist at his small-town movie theater.',
    poster: '/assets/Images/Cinema.jpg'
  },
  {
    id: '49',
    title: 'Modern Times',
    genre: 'Comedy',
    imdbRating: 8.5,
    synopsis: "Charlie Chaplin's iconic Tramp struggles to survive in the industrialized world, facing economic hardship and finding love along the way.",
    poster: '/assets/Images/ModernTimes.jpg'
  },
  {
    id: '50',
    title: 'Alien',
    genre: 'Horror',
    imdbRating: 8.5,
    synopsis: 'The crew of a deep-space mining ship encounters a deadly alien organism that begins to hunt them one by one.',
    poster: '/assets/Images/Alien.jpg'
  }
];

const seedDatabase = async () => {
  try {
    await Movie.deleteMany();
    const insertedMovies = await Movie.insertMany(mockMovies.map(movie => ({
  _id: movie.id,
      title: movie.title,
      genre: movie.genre,
      imdbRating: movie.imdbRating,
      synopsis: movie.synopsis,
      poster: movie.poster,
    })));
    console.log('Database seeded with', insertedMovies.length, 'movies');
    mongoose.connection.close();
  } catch (error) {
    console.error('Seeding error:', error);
    mongoose.connection.close();
  }
};

seedDatabase();