export default {
	partnerList: [],
	
	async openCreatePartnerModal() {
		if (DataFormater.openedCategoryId < 0)
			return showAlert("Impossible de trouvé la catégorie dans le backend, impossible de rajouté un partenaire !", "error");
		await GetAllPartnerForSubcategory.run();
		
		this.partnerList = GetAllPartnerForSubcategory.data.data.getAllPartnersOrBySubCategory.map((currentPartner) =>
			({"name": currentPartner.label, "code": currentPartner.label})
		);
		
		showModal(CreatePartnerModal.name);
	},
	
	createNewPartner(newPartner) {
		if (JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"].hasOwnProperty(newPartner))
			return showAlert("Le partenaire est déjà présent dans la catégorie !");
		JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][newPartner] = {};
		
		DataFormater.loadAllData();
		DataFormater.updateOpenedCategory(DataFormater.openedCategoryLabel, JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]);
		showModal(OfferModificationModal.name);
	}
}