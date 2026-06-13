export const WHATSAPP_NUMBER = '966579092839';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_MSG = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const PEXELS = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const SPA_IMAGES = {
  hero:        PEXELS(3757952, 1920),
  about:       PEXELS(3757946, 1200),
  moroccanBath: PEXELS(3985360, 1200),
  massage1:    PEXELS(3764013, 800),
  massage2:    PEXELS(3757942, 800),
  massage3:    PEXELS(3768916, 800),
  massage4:    PEXELS(3757947, 800),
  massage5:    PEXELS(4056535, 800),
  candles:     PEXELS(1456291, 800),
  aromatherapy: PEXELS(3757949, 800),
  relax:       PEXELS(3757953, 800),
  luxury:      PEXELS(3764568, 800),
  steam:       PEXELS(3757944, 800),
  // gallery images removed
};
