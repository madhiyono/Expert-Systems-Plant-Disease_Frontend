import CryptoJS from 'crypto-js'

// Read from Vite env; never hardcode secrets in source control
const APP_KEY = import.meta.env?.VITE_APP_KEY

if (!APP_KEY && import.meta.env?.MODE !== 'production') {
  // eslint-disable-next-line no-console
  console.warn('[secured] VITE_APP_KEY is not set. Encryption will be weak or fail.')
}

export function encryptKey(data) {
  const dataHasBeenEncrypt = CryptoJS.AES.encrypt(data, APP_KEY || '')
  return dataHasBeenEncrypt.toString()
}

export function decryptKey(encryptedData) {
  const dataHasBeenDecrypt = CryptoJS.AES.decrypt(encryptedData, APP_KEY || '')
  return dataHasBeenDecrypt.toString(CryptoJS.enc.Utf8)
}
