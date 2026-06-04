import { App, PluginSettingTab, Setting } from 'obsidian';
import type NewNoteButtonPlugin from './main';

export interface NewNoteButtonSettings {
	targetFolder: string;
}

export const DEFAULT_SETTINGS: NewNoteButtonSettings = {
	targetFolder: '',
};

export class NewNoteButtonSettingTab extends PluginSettingTab {
	plugin: NewNoteButtonPlugin;

	constructor(app: App, plugin: NewNoteButtonPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Target folder')
			.setDesc(
				'Vault-relative folder path. Leave empty to create notes in the vault root.',
			)
			.addText((text) =>
				text
					.setPlaceholder('Daily notes')
					.setValue(this.plugin.settings.targetFolder)
					.onChange(async (value) => {
						this.plugin.settings.targetFolder = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
