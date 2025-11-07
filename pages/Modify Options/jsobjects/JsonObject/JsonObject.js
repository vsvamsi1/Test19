export default {
	contractDefaultOptions: {},
	diffs: null,
	
	isLoading: true,
	versionToRestore: "",
	
	async loadJsonFromBack() {
		this.isLoading = true;
		await GetJson.run();
		this.contractDefaultOptions = structuredClone(GetJson.data.data.getContractOptionsOffers.contractOptionsOffers);
		DataFormater.loadAllData();
		this.isLoading = false;
	},
	
	async loadJson(json) {
		this.contractDefaultOptions = structuredClone(json);
		DataFormater.loadAllData();
	},
	
	async openSaveModal() {
		this.isVerified = false;
		this.diffs = DeepDiff.diff(GetJson.data.data.getContractOptionsOffers.contractOptionsOffers, this.contractDefaultOptions);
		if (!this.diffs)
			this.diffs = [];
		showModal(DisplayJsonDiff.name);
	},
	
	async saveJson() {
		await SaveJson.run();
		if (SaveJson.data.data.saveContractOptionsOffers == false) {
			showAlert("Erreur lors de la sauvegarde du JSON !", "error");
		}
		await this.loadJsonFromBack();
		showAlert("Sauvegarde réussit !", "success");
		closeModal(DisplayJsonDiff.name);
	},
	
	/*
	 * Used to save JSON from the custom widget
	 */
	saveTextJson(newJson) {
		const parsedJson = JSON.parse(newJson)
		this.contractDefaultOptions = parsedJson;
		DataFormater.loadAllData();
		showAlert("Les informations ont bien été sauvegardé et enregistrée !");
	},
	
	isVerified: false,
	isValid: false,
	
	async verifyJson() {
		this.isVerified = false;
		await CheckJsonValidity.run();
		
		if (CheckJsonValidity.data.data.isContractOptionsOffersValid.valid) {
			showAlert("Le JSON est bien validé !", "success");
		} else {
			showAlert("Le JSON est invalida !", "error");
		}
		
		this.isValid = CheckJsonValidity.data.data.isContractOptionsOffersValid.valid;
		this.isVerified = true;
	},
	
	async resetData() {
		await this.loadJsonFromBack();
	},
	
	async restoreVersion(versionId) {
		this.versionToRestore = versionId;
		await RestoreVersionRequest.run();
		if (!RestoreVersionRequest.data.data.restoreContractOptionsVersion)
			return showAlert("Erreur durant la restoration de la version !", "error");
		await this.loadJsonFromBack();
		closeModal(VersionRestorationModal.name);
		showAlert("La version a bien été appliqué !", "success");
	}
}