export default {
	openCreateOfferModal() {
		NewOfferLabelInput.setValue("");
		showModal(CreateOfferModal.name);		
	},
	
	createNewOffer(newOfferLabel) {
		if (JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][OfferDataFormater.selectedPartnerLabel].hasOwnProperty(newOfferLabel))
			return showAlert("Une offre existe déjà avec ce label !", "error");
		
		const offerValues = structuredClone(Constant.defaultOfferValues);
		
		const optionsCategories = JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsCategories"];
		const optionsDetails = JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsDetails"];
		for (const categoryKey in optionsCategories) {
  		offerValues["ratings"][categoryKey + "_rating"] = -1;
		}
		for (const option in optionsDetails) {
			offerValues["values"][option] = Constant.optionTypeDefaultValues[optionsDetails[option].type];
		}

		JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][OfferDataFormater.selectedPartnerLabel][newOfferLabel] = offerValues;
		OfferDataFormater.deepReload();
		showModal(OfferModificationModal.name);
	}
}