export const qqloader = async (): Promise<{ quote: string}> => {
  const KEY = process.env.NEXT_PUBLIC_KEY_QQ;
  
  if (!KEY) throw new Error('API fails');

  const res = await fetch(KEY);
  if (!res.ok) throw new Error('Failed API');

  const data = await res.json(); 
  return { quote: data.slip.advice};
};
