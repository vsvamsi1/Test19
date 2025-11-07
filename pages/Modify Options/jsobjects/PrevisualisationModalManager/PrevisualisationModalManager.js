export default {
	selectedVersionId: "",
	
	openPrevisualisationModal(selectedVersionId) {
		this.selectedVersionId = selectedVersionId;
		GetJsonById.run();
		showModal(PrevisualisationModal.name);
	},
	
	applyVersionInLocal(versionId) {
		this.selectedVersionId = versionId;
		GetJsonById.run();
		JsonObject.loadJson(GetJsonById.data.data.getContractOptionsByVersion.contractOptionsOffers);
		showAlert("La version a bien été chargée en local");
	}
}