/**
 * INDIAN_PHOTOS.js
 * All images are from Pexels — authentic Indian wedding & lifestyle photography.
 * Free to use. Single source of truth for all image URLs across the app.
 */

const P = 'https://images.pexels.com/photos'
const q = 'auto=compress&cs=tinysrgb'

export const INDIAN_PHOTOS = {
  // ── WEDDING CEREMONIES ──────────────────────────────────────
  // Indian bride in red lehenga, marigold decor
  bride_lehenga:      `${P}/1024993/pexels-photo-1024993.jpeg?${q}&w=1600`,
  // Indian couple during pheras around sacred fire
  pheras_ceremony:    `${P}/3014856/pexels-photo-3014856.jpeg?${q}&w=1600`,
  // Grand floral mandap with marigold and rose decoration
  mandap_floral:      `${P}/1456613/pexels-photo-1456613.jpeg?${q}&w=1600`,
  // Bride closeup — maang tikka, nath, heavy bridal makeup
  bridal_closeup:     `${P}/2253870/pexels-photo-2253870.jpeg?${q}&w=900`,
  // Indian wedding couple portrait
  couple_portrait:    `${P}/3662630/pexels-photo-3662630.jpeg?${q}&w=900`,
  // Haldi ceremony — turmeric paste on bride
  haldi_ceremony:     `${P}/5710079/pexels-photo-5710079.jpeg?${q}&w=900`,
  // Wedding guests — family celebration
  wedding_guests:     `${P}/1024960/pexels-photo-1024960.jpeg?${q}&w=900`,
  // Baraat — groom on horse with celebrations
  baraat:             `${P}/8134698/pexels-photo-8134698.jpeg?${q}&w=900`,
  // Mehendi on hands
  mehendi_hands:      `${P}/2827431/pexels-photo-2827431.jpeg?${q}&w=900`,
  // South Indian wedding — silk saree, gold jewellery
  south_indian:       `${P}/3014963/pexels-photo-3014963.jpeg?${q}&w=900`,

  // ── CITY LANDMARKS ──────────────────────────────────────────
  // India Gate, New Delhi
  delhi:              `${P}/1007426/pexels-photo-1007426.jpeg?${q}&w=400`,
  // Marine Drive / Gateway of India, Mumbai
  mumbai:             `${P}/2846217/pexels-photo-2846217.jpeg?${q}&w=400`,
  // Hawa Mahal, Jaipur
  jaipur:             `${P}/3581916/pexels-photo-3581916.jpeg?${q}&w=400`,
  // Charminar, Hyderabad
  hyderabad:          `${P}/3581368/pexels-photo-3581368.jpeg?${q}&w=400`,
  // Bangalore cityscape
  bangalore:          `${P}/3014963/pexels-photo-3014963.jpeg?${q}&w=400`,
  // Howrah Bridge, Kolkata
  kolkata:            `${P}/3373736/pexels-photo-3373736.jpeg?${q}&w=400`,

  // ── PEOPLE (Indian) ─────────────────────────────────────────
  // Indian professional woman
  woman_professional: `${P}/3756679/pexels-photo-3756679.jpeg?${q}&w=300`,
  // Indian professional man
  man_professional:   `${P}/2379004/pexels-photo-2379004.jpeg?${q}&w=300`,
  // Indian creative woman
  woman_creative:     `${P}/3756681/pexels-photo-3756681.jpeg?${q}&w=300`,
  // Indian tech professional
  man_tech:           `${P}/2182970/pexels-photo-2182970.jpeg?${q}&w=300`,
}

export default INDIAN_PHOTOS
