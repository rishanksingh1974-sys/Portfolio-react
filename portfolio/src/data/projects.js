/*
 * Projects grouped by category. `github` and `live` are optional —
 * their buttons are only shown when a link is provided.
 * `featured: true` renders the group's cards in a narrower, highlighted grid.
 */
export const projectGroups = [
  {
    title: "Major Projects",
    featured: true,
    projects: [
      {
        title: "Wanderlust",
        description:
          "A full-stack travel listing platform where users can explore stays, create listings, and manage their travel experiences.",
        image: "/Wanderlust.png",
        technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
        github: "https://github.com/rishanksingh1974-sys/Air-bnb",
      },
    ],
  },
  {
    title: "Minor Projects",
    projects: [
      {
        title: "Weather Search",
        description:
          "A React application that allows users to search for weather information by entering a city name.",
        image: "/weather.png",
        technologies: ["React", "JavaScript", "Weather API", "CSS"],
        github: "https://github.com/rishanksingh1974-sys/Weather-App",
        live: "https://weather-app-rho-lovat-71.vercel.app/",
      },
      {
        title: "Simon Game",
        description:
          "A browser-based memory game where players repeat an increasingly complex sequence of colors and sounds.",
        image: "/simon.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/rishanksingh1974-sys/Simon-game",
        live: "https://simongame-five-lovat.vercel.app/",
      },
      {
        title: "Spotify Clone",
        description:
          "A frontend recreation of Spotify's music player interface, built to practice website layouts and CSS styling.",
        image: "/spotify.png",
        technologies: ["HTML", "CSS"],
        github: "https://github.com/rishanksingh1974-sys/Project-Spotify-",
        live: "https://spotify-rishank3.vercel.app/",
      },
    ],
  },
];
