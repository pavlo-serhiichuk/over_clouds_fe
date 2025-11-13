export const createImageLink = (avatar: string) => {
  return import.meta.env.VITE_API_URL + '/' + avatar
}