export const lay = (key: string) => {
	const data = localStorage.getItem(key);
	return data ? JSON.parse(data) : [];
};

export const luu = (key: string, data: any) => {
	localStorage.setItem(key, JSON.stringify(data));
};
