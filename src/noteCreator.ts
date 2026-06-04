import { App, Notice, TFolder, normalizePath } from 'obsidian';
import type { NewNoteButtonSettings } from './settings';

const DEFAULT_NOTE_NAME = 'Untitled';

export async function createRibbonNote(
	app: App,
	settings: NewNoteButtonSettings,
): Promise<void> {
	try {
		const targetFolder = normalizeTargetFolder(settings.targetFolder);

		if (targetFolder.length > 0) {
			await ensureFolderExists(app, targetFolder);
		}

		const filePath = findAvailableNotePath(app, targetFolder);
		const file = await app.vault.create(filePath, '');
		await app.workspace.getLeaf(false).openFile(file);
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		new Notice(`Could not create note: ${message}`);
	}
}

export function normalizeTargetFolder(rawPath: string): string {
	const trimmed = rawPath.trim().replace(/\\/g, '/');

	if (trimmed.length === 0) {
		return '';
	}

	const segments = trimmed.split('/').filter((segment) => segment.length > 0);

	if (segments.some((segment) => segment === '.' || segment === '..')) {
		throw new Error('Target folder cannot contain . or .. segments.');
	}

	return normalizePath(segments.join('/'));
}

async function ensureFolderExists(app: App, folderPath: string): Promise<void> {
	const segments = folderPath.split('/');
	let currentPath = '';

	for (const segment of segments) {
		currentPath =
			currentPath.length === 0 ? segment : `${currentPath}/${segment}`;

		const existing = app.vault.getAbstractFileByPath(currentPath);

		if (existing instanceof TFolder) {
			continue;
		}

		if (existing !== null) {
			throw new Error(`Target path exists and is not a folder: ${currentPath}`);
		}

		await app.vault.createFolder(currentPath);
	}
}

function findAvailableNotePath(app: App, targetFolder: string): string {
	for (let index = 0; ; index += 1) {
		const noteName =
			index === 0 ? `${DEFAULT_NOTE_NAME}.md` : `${DEFAULT_NOTE_NAME} ${index}.md`;
		const filePath =
			targetFolder.length === 0 ? noteName : `${targetFolder}/${noteName}`;

		if (app.vault.getAbstractFileByPath(filePath) === null) {
			return filePath;
		}
	}
}
