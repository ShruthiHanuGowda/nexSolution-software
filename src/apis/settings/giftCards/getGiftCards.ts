import { BASE_URL } from '@flyksoft/helpers/constants';

export const postCreateNewGiftCards = async (
  data: newGiftCardsProps,
  token: string,
  branchId: string
) => {
  const response = await fetch(`${BASE_URL}/giftcard`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
