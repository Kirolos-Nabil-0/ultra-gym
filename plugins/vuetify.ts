import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    theme: {
      defaultTheme: 'light',
      themes: {
        light: {
          colors: {
            primary: '#1867C0',
            secondary: '#5CBBF6',
          },
        },
        dark: {
          colors: {
            primary: '#2196F3',
            secondary: '#424242',
          },
        },
      },
    },
  })
  app.vueApp.use(vuetify)
})
