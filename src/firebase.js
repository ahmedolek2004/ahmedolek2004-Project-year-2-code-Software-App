// firebase.js — All Firebase config and operations
// Owner: Data Team — only this file touches Firebase

import { initializeApp }                                   from 'firebase/app'
import { getAuth, signInWithEmailAndPassword,
         signOut, onAuthStateChanged }                     from 'firebase/auth'
import { getDatabase, ref, onValue, update }               from 'firebase/database'

// ── Config ─────────────────────────────────────────────────────────────────
// Replace every value below with your real config from:
// Firebase Console → Project Settings → Your Web App

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app  = initializeApp(config)
const auth = getAuth(app)
const db   = getDatabase(app)

// ── Auth ────────────────────────────────────────────────────────────────────

export const login        = (id, pass) => signInWithEmailAndPassword(auth, `${id}@smartstrip.local`, pass)
export const logout       = ()         => signOut(auth)
export const onAuthChange = (cb)       => onAuthStateChanged(auth, cb)

// ── Outlets ─────────────────────────────────────────────────────────────────

export const listenOutlets = (id, cb)      => onValue(ref(db, `powerstrips/${id}/outlets`), s => cb(s.val()))
export const toggleOutlet  = (id, i, on)   => update(ref(db, `powerstrips/${id}/outlets/${i}`), { on })
export const renameOutlet  = (id, i, name) => update(ref(db, `powerstrips/${id}/outlets/${i}`), { name: name.trim() || `Outlet ${i + 1}` })

export function setAllOutlets(id, on) {
  const u = {}
  for (let i = 0; i < 8; i++) u[`powerstrips/${id}/outlets/${i}/on`] = on
  return update(ref(db), u)
}

// ── Realtime (ESP32 writes voltage + current every ~5 s) ────────────────────

export const listenRealtime = (id, cb) => onValue(ref(db, `powerstrips/${id}/realtime`), s => cb(s.val()))

// ── Config ──────────────────────────────────────────────────────────────────

export const listenConfig = (id, cb)   => onValue(ref(db, `powerstrips/${id}/config`), s => cb(s.val()))
export const saveRate     = (id, rate) => update(ref(db, `powerstrips/${id}/config`), { rate })

// ── History (ESP32 writes monthly totals — website reads only) ───────────────

export const listenHistory = (id, cb) => onValue(ref(db, `powerstrips/${id}/monthly`), s => cb(s.val()))

// ── Safety limits ────────────────────────────────────────────────────────────
// Global  → applies to the whole strip total
// Outlets → applies per outlet (proportional estimate)

export const listenSafety     = (id, cb)        => onValue(ref(db, `powerstrips/${id}/safety`), s => cb(s.val()))
export const saveGlobalLimits = (id, limits)     => update(ref(db, `powerstrips/${id}/safety/global`), limits)
export const saveOutletLimits = (id, i, limits)  => update(ref(db, `powerstrips/${id}/safety/outlets/${i}`), limits)
