export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  hero: photo('1503376780353-7e6692767b70', 2200),
  workshop: photo('1487754180451-c456f719a1fc', 1400),
  about: photo('1486262715619-67b85e0b08d3', 1400),
  fleet: photo('1541443131876-44b03de101c5', 1800),
}
