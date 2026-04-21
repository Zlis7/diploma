import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

export default defineNuxtPlugin(() => {
  const firebaseConfig = {
    apiKey: 'AIzaSyB3y10fCjM-97b3hI79ROLAT4StISFP9-g',
    authDomain: 'diploma-f7504.firebaseapp.com',
    databaseURL: 'https://diploma-f7504-default-rtdb.firebaseio.com',
    projectId: 'diploma-f7504',
    storageBucket: 'diploma-f7504.firebasestorage.app',
    messagingSenderId: '550940309636',
    appId: '1:550940309636:web:2c040e05a0587ee1eeaad1',
    measurementId: 'G-6VQSTG006P',
  }

  const app = initializeApp(firebaseConfig)
  const auth = getAuth(app)
  const database = getDatabase(app)

  return {
    provide: {
      auth,
      database,
    },
  }
})
