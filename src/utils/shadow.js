export default function shadow({ opacity, radius, offsetY = 0 }) {
  return {
    shadowColor: '#000',
    shadowOpacity: opacity,
    shadowRadius: radius,
    shadowOffset: {
      width: 0,
      height: offsetY
    }
  }
}
