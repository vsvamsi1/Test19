export default {
	formatedOptions: null,
	 
	openRemoveOptionModalManager() {
		const presentOptions = Object.keys(OfferDataFormater.selectedOfferData.values);
		
		if (presentOptions.length == 0)
			return showAlert("Aucune donnée à supprimer dans l'offre !");
			
		this.formatedOptions = presentOptions.map(current => {
			return {
				"label": JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsDetails"][current]["title"],
				"code": current,
			}
		});
		showModal(RemoveOptionModal.name);
	},
	
	deleteOptionValueAndCloseModal(optionLabels) {
		for (const label of optionLabels) {
			if (!OfferDataFormater.selectedOfferData.values.hasOwnProperty(label)) {
				showAlert(`Impossible de trouver l'option "${label}" dans l'offre à supprimer !`, "error");
			} else {
				delete OfferDataFormater.selectedOfferData.values[label];	
			}
		}
		OfferDataFormater.deepReload();
		closeModal(RemoveOptionModal.name);
	}
}