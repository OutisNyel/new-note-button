import * as Obsidian from 'obsidian';

const messages = {
	en: {
		targetFolderName: 'Target folder',
		targetFolderDesc:
			'Vault-relative folder path. Leave empty to create notes in the vault root.',
		targetFolderPlaceholder: 'Daily notes',
	},
	zh: {
		targetFolderName: '目标文件夹',
		targetFolderDesc: '仓库内的相对文件夹路径。留空则在仓库根目录创建笔记。',
		targetFolderPlaceholder: '日记',
	},
} as const;

type Language = keyof typeof messages;
type MessageKey = keyof (typeof messages)['en'];

function getCurrentLanguage(): Language {
	const language = Obsidian.moment.locale?.() ?? 'en';

	if (language.toLowerCase().startsWith('zh')) {
		return 'zh';
	}

	return 'en';
}

export function t(key: MessageKey): string {
	return messages[getCurrentLanguage()][key] ?? messages.en[key];
}
