// Projektowane wysokości pomieszczeń mieszkalnych we wszystkich ośmiu lokalach.
export const roomHeightCm = Object.freeze({ ground: 290, upper: 280 });

function metres(cm) {
  return (cm / 100).toFixed(2).replace(".", ",") + " m";
}

export const groundHeight = metres(roomHeightCm.ground);
export const upperHeight = metres(roomHeightCm.upper);
export const heightPhrase = `${groundHeight} na parterze i ${upperHeight} na piętrze`;
export const heightScope = "Podane wysokości dotyczą pomieszczeń mieszkalnych. Nie obejmują garaży, pomieszczeń technicznych ani miejscowych obniżeń sufitu.";
