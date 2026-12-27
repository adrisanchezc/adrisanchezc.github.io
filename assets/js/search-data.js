// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-inicio",
    title: "Inicio",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-investigación",
          title: "Investigación",
          description: "Sistemas dinámicos, teoría ergódica y aprendizaje automático aplicado.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/investigacion/";
          },
        },{id: "nav-publicaciones",
          title: "Publicaciones",
          description: "Artículos, capítulos, preprints y tesis, del más reciente al más antiguo.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publicaciones/";
          },
        },{id: "nav-cursos",
          title: "Cursos",
          description: "Cursos que he impartido en la Universidad de Costa Rica.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cursos/";
          },
        },{id: "nav-charlas",
          title: "Charlas",
          description: "Charlas, seminarios, pósteres y participación en eventos académicos.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/charlas/";
          },
        },{id: "nav-currículo",
          title: "Currículo",
          description: "También puede descargarlo en PDF con el ícono de la derecha.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_Adriana_Sanchez_Chavarria.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%64%72%69%61%6E%61.%73%61%6E%63%68%65%7A_%63@%75%63%72.%61%63.%63%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=eJg1zagAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-7778-3977", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/adrisanchezc", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/adriana-cristina-sánchez-chavarría-9371561b0", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
