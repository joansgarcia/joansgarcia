import { createColorScheme, createLocalStorage } from '@ui-sdk/core';

export const colorScheme = createColorScheme({
	defaultValue: 'dark',
	global: true,
	storage: createLocalStorage('color-scheme')
});
