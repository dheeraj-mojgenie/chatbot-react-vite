function getNameById(id, data) {
  const foundCountry = data?.find((list) => parseInt(list?.id, 10) === parseInt(id, 10));
  return foundCountry?.attributes.name || null;
}

export default getNameById;
