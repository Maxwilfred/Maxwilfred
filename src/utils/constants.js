// Constantes de l'application
export const APP_CONFIG = {
  name: 'Portfolio Maxwilfred',
  version: '1.0.0',
  author: 'DJASRANGUÉ G. Maxwellfred',
  github: {
    username: 'Maxwilfred',
    api: {
      baseUrl: 'https://api.github.com',
      endpoints: {
        user: '/users/Maxwilfred',
        repos: '/users/Maxwilfred/repos',
        starred: '/users/Maxwilfred/starred'
      }
    }
  },
  social: {
    github: 'https://github.com/Maxwilfred',
    email: 'd.maxwilfredbl@gmail.com',
    phone: '+212624291947'
  },
  contact: {
    email: 'd.maxwilfredbl@gmail.com',
    phone: '+212624291947',
    address: 'N° 59 RUE CADI AYAD I Settat Maroc'
  }
}

// URLs et chemins
export const ROUTES = {
  home: '/',
  about: '#about',
  skills: '#skills',
  experience: '#experience',
  projects: '#projects',
  contact: '#contact'
}

// Configuration des métadonnées
export const META = {
  title: 'Maxwillfred - Portfolio',
  description: 'Portfolio de DJASRANGUÉ G. Maxwellfred - Chef de Projet Digital en devenir, Développeur passionné spécialisé en web et mobile.',
  keywords: 'développeur, web, mobile, portfolio, vue.js, react, laravel, php, javascript',
  author: 'DJASRANGUÉ G. Maxwellfred'
}