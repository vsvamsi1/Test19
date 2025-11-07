export default {
	formatedOptions: null,
	
	_getMissingOptions() {
		const presentOptionLabels = Object.keys(OfferDataFormater.selectedOfferData.values);
		return DataFormater.openedOptions.filter(option => {
    	return !presentOptionLabels.includes(option.label);
  	});
	},
	
	formatOptionToSelect(options) {
		return options.map((option) => ({
			"label": option.title,
			"code": option.label,
		}));
	},
	
	openAddOptionModal() {
		const missingOptions = this._getMissingOptions();
		
		if (missingOptions.length == 0) {
			return showAlert("Toutes les options ont déjà été ajoutée !", "info");
		}
		
		this.formatedOptions = this.formatOptionToSelect(missingOptions);
		AddOptionSelect.setSelectedOptions([]);
		
		showModal(AddOptionModal.name);
	},
	
	
	_getOptionDefaultValue(optionLabel) {
		if (Constant.specialsOptionsDefaultValues.hasOwnProperty(optionLabel))
			return Constant.specialsOptionsDefaultValues[optionLabel];
		
		const optionDetails = DataFormater.openedOptions.find(current => current.label == optionLabel);
		if (optionDetails) {
			if (!Constant.optionTypeDefaultValues.hasOwnProperty(optionDetails.type))
				return null;
			return Constant.optionTypeDefaultValues[optionDetails.type];
		} else {
			return null;
		}
	},
	
	addOptionAndCloseModal(optionsLabels) {
		for (const label of optionsLabels) {
			const defaultValue = this._getOptionDefaultValue(label);
			
			if (defaultValue == null) {
				showAlert(`Impossible de trouvé la valeur par défaut de l'option ${label}`);
			} else {
				console.log("coucou", label);
				OfferDataFormater.selectedOfferData["values"][label] = defaultValue;		
			}
		}
		OfferDataFormater.deepReload();
		showModal(OfferModificationModal.name);
	},
}