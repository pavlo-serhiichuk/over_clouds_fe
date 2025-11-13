export default (fileName: string | undefined): string => {
  let result: string = ''

  if (!fileName) {
    return result
  }

  if (fileName.length > 15) {
    const fileType = fileName.split('.').pop()
    result = fileName.slice(0, 8) + '... .' + fileType;
  } else {
    result = fileName
  }
  return result
}
