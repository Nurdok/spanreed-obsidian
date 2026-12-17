import {describe, expect, it} from 'vitest';
import {DEFAULT_SETTINGS, mergeSettings} from '../src/settings';

describe('mergeSettings', () => {
	it('sets no script folder by default', () => {
		expect(DEFAULT_SETTINGS.scriptFolder).toBe('');
		expect(mergeSettings({}).scriptFolder).toBe('');
		expect(mergeSettings(null).scriptFolder).toBe('');
	});

	it('keeps a saved script folder', () => {
		expect(mergeSettings({scriptFolder: 'Scripts/Spanreed'}).scriptFolder).toBe('Scripts/Spanreed');
	});

	it('drops a script folder that is not text', () => {
		expect(mergeSettings({scriptFolder: 42}).scriptFolder).toBe('');
	});
});
