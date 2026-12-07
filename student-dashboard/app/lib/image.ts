// Een eigen foto voor de versiering van een kaart. De foto blijft op het
// toestel (localStorage), er wordt niets opgeladen. Een foto van een gsm is
// al snel enkele MB; localStorage kan maar ± 5 MB aan. Daarom verkleinen we
// ze eerst tot max. 600 px en bewaren we ze als JPEG.

const MAX_SIZE = 600

export async function shrinkImage(file: File) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIZE / Math.max(bitmap.width, bitmap.height))
  // Een canvas buiten de pagina: niet in de DOM, enkel om te tekenen
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', 0.8)
}
