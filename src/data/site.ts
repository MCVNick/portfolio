export const site = {
  name: "Nick McQueen",
  title: "Web Developer",
  email: "nickmcqueen111@gmail.com",
  phoneDisplay: "(801) 558-7870",
  phoneHref: "tel:+18015587870",
  mailto: "mailto:nickmcqueen111@gmail.com",
  description:
    "This is a portfolio page for Nick McQueen. Nicholas McQueen is a Web Developer that graduated from Utah Valley University and DevMountain.",
  about:
    "Every day is an opportunity to learn something new and grow from experience. I’m a results oriented person who enjoys the challenges that writing code can present. My problem solving skills, as well as my strategic thinking give me the ability to quickly find efficient solution to a problem. I’m a self-starter and work well individually while also enjoying the interaction and dynamics of a team environment. I take pride in my work and feel a sense of accomplishment in a job well done. I always strive to meet or exceed the requirements of a project before me. I enjoy video games, Scouting, being outdoors and volunteering at my church.",
  social: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/n-mcqueen/",
      icon: "/images/social/LinkedIn.png",
    },
    {
      name: "GitHub",
      href: "https://github.com/MCVNick",
      icon: "/images/social/Github.png",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/nick.mcqueen.585",
      icon: "/images/social/Facebook.png",
    },
  ],
} as const;

export const navItems = [
  { to: "/Home", label: "Home", match: ["/", "/Home"] },
  { to: "/About-Me", label: "About Me", match: ["/About-Me"] },
  { to: "/Skills", label: "Skills", match: ["/Skills"] },
  { to: "/Projects", label: "Projects", match: ["/Projects"] },
  { to: "/Contact-Me", label: "Contact Me", match: ["/Contact-Me"] },
] as const;

export const skills = [
  {
    name: "React",
    href: "https://reactjs.org/docs/getting-started.html",
    icon: "/images/skills/React.png",
  },
  {
    name: "JavaScript",
    href: "https://devdocs.io/javascript/",
    icon: "/images/skills/JavaScript.png",
  },
  {
    name: "HTML5",
    href: "https://devdocs.io/html/",
    icon: "/images/skills/HTML5.png",
  },
  {
    name: "CSS3",
    href: "https://devdocs.io/css/",
    icon: "/images/skills/CSS3.png",
  },
  {
    name: "PostgreSQL",
    href: "https://www.postgresql.org/docs/",
    icon: "/images/skills/PostgreSQL.png",
  },
  {
    name: "Node.JS",
    href: "https://nodejs.org/en/docs/",
    icon: "/images/skills/NodeJS.png",
  },
  {
    name: "Express",
    href: "https://expressjs.com/en/api.html",
    icon: "/images/skills/Express.png",
  },
  {
    name: "Redux",
    href: "https://redux.js.org/",
    icon: "/images/skills/Redux.png",
  },
] as const;

export const projects = [
  {
    title: "799 Scouts Website",
    description:
      "This is the scouts website for troop and pack 799. I am currently working on it, so you will have to visit the website to see what it looks like.",
    links: [
      { label: "799 Scouts GitHub", href: "https://github.com/MCVNick/799scouts" },
      { label: "799 Scouts Website", href: "https://www.799scouts.com/" },
    ],
  },
  {
    title: "NSL Personal Project",
    description:
      "This was a three week project that I was able to work on cloning KSL's website. In this project I learned how to use CSS Grid, SCSS, JavaScript to manipulate classes and cause tabs to close. I also worked on form validation and the back end. The back end used massive. It also was able to control when the web page loaded new content. This allowed for the API that I was using to not hit it's daily limit.",
    video: "/media/nslVideo.mp4",
    embed: {
      title: "NSL",
      src: "https://nsl.nicholasmcqueen.com/",
      note: "Note: The website updates periodically to not hit an API cap. You may need to refresh the page if clicking on an article results in an empty page.",
    },
    links: [
      { label: "NSL GitHub", href: "https://github.com/MCVNick/nsl-classifieds" },
      { label: "NSL Website", href: "https://nsl.nicholasmcqueen.com/" },
    ],
  },
  {
    title: "Pear Programming Group Project",
    description:
      "This is another three week project that I worked on at DevMountain. During this project I worked with three other members to create an online code editor. We used Monaco, Socket.io, Amazon S3, React Dropzone, SCSS, bcrypt, express, massive, and many more. This project also had lots of form validation.",
    extra:
      "Working on a team was amazing. We all came up with solutions and worked together very well. During this project we also learned to develop our skills on GitHub.",
    video: "/media/PearProgrammingVideo.mp4",
    links: [
      {
        label: "PearProgramming GitHub",
        href: "https://github.com/sudorm-rfdot/pearprogramming",
      },
      { label: "PearProgramming Website", href: "https://pearprogramming.co/" },
    ],
  },
  {
    title: "Magic Card Personal Project",
    description:
      "This was my very first project at DevMountain. It was a project that taught us that we were supposed to use full CRUD (Create, Read, Update, and Delete) on websites. In my app I was able to search through a catalog of Magic cards. There were 260,000 cards it could search for and find.",
    video: "/media/mtgVideo.mp4",
    links: [
      {
        label: "Magic Card GitHub",
        href: "https://github.com/MCVNick/crud-magic-api",
      },
    ],
  },
] as const;
