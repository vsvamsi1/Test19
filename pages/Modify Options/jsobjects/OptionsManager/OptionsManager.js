export default {
	closeOptionsManagerModal() {
		showModal(CategoryModificationModal.name);
	},
	
	openOptionsManagerModal() {
		showModal(CreateOptionModal.name);
	},
	
	createOption() {
		const label = OptionLabelInput.text;
		const name = OptionNameInput.text;
		const category = OptionCategoySelect.selectedOptionValue;
		const type = OptionTypeInput.selectedOptionValue;
		const unit = OptionUnitInput.text;
		const description = OptionDescriptionInput.text;
		
		if (!Utils.validateLabel(label))
			return showAlert(Constant.labelFormatError(label));
		
		JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsDetails"][label] = {
			unit,
			type,
			category,
			description,
			title: name,
		};
		
		DataFormater.loadAllData();
		DataFormater.updateOpenedCategory(DataFormater.openedCategoryLabel, JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]);
		this.closeOptionsManagerModal();
	}
}