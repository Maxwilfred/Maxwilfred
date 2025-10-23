import { defineStore } from 'pinia'

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    personalInfo: {
      name: 'DJASRANGUÉ G. Maxwellfred',
      title: 'Chef de Projet Digital en devenir',
      phone: '+212624291947',
      email: 'd.maxwilfredbl@gmail.com',
      address: 'N° 59 RUE CADI AYAD I Settat Maroc',
      github: 'https://github.com/Maxwilfred'
    },
    skills: {
      frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js'],
      backend: ['PHP', 'Python', 'Laravel', 'Node.js'],
      tools: ['Git', 'Responsive Design', 'UI/UX', 'Agile', 'Scrum', 'Figma']
    },
    languages: [
      { name: 'Français', level: 95, proficiency: 'Excellent' },
      { name: 'Anglais', level: 70, proficiency: 'Intermédiaire' },
      { name: 'Arabe', level: 30, proficiency: 'Débutant' },
      { name: 'Espagnol', level: 20, proficiency: 'Débutant' }
    ]
  }),

  getters: {
    fullName: (state) => state.personalInfo.name,
    contactInfo: (state) => ({
      phone: state.personalInfo.phone,
      email: state.personalInfo.email,
      address: state.personalInfo.address
    })
  }
})