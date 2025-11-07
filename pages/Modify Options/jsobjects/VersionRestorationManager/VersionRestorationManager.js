export default {
	async openVersionResorationModal() {
		await GetVersions.run();
		showModal(VersionRestorationModal.name);
	}
}