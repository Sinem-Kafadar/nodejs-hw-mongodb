const parseSortOrder = (sortOrder) => {
  const isKnownOrder = ['asc', 'desc'].includes(sortOrder);

  if (isKnownOrder) {
    return sortOrder;
  }

  return 'asc';
};

export const parseSortParams = (query) => {
  const { sortBy, sortOrder } = query;

  return {
    sortBy: sortBy || '_id',
    sortOrder: parseSortOrder(sortOrder),
  };
};
