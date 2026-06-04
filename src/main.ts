import { Plugin } from 'obsidian';
import { createRibbonNote } from './noteCreator';
import {
	DEFAULT_SETTINGS,
	NewNoteButtonSettingTab,
	NewNoteButtonSettings,
} from './settings';

export default class NewNoteButtonPlugin extends Plugin {
	settings!: NewNoteButtonSettings;

	async onload() {
		await this.loadSettings();

		this.addRibbonIcon('file-plus', 'Create ribbon note', () => {
			void createRibbonNote(this.app, this.settings);
		});

		this.addCommand({
			id: 'create-ribbon-note',
			name: 'Create ribbon note',
			callback: () => {
				void createRibbonNote(this.app, this.settings);
			},
		});

		this.addSettingTab(new NewNoteButtonSettingTab(this.app, this));
	}

	onunload() {}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<NewNoteButtonSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
