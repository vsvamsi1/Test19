export default {
	openOptionsCategoryPopup() {
		CategoryLabelInput.setValue("");
		CategoryTitleInput.setValue("");
		CategoryBackgroundColorInput.setValue(Constant.defaultCategoryBackgroundColor);
		CategoryTextColorInput.setValue(Constant.defaultCategoryTextColor);
		CategoryIconInput.setValue("");
		CategoryCollapsableSwitch.setDisabled();
		showModal(CreateOptionsCategoryModal.name);
	},
	
	closeOptionsCategoryPopup() {
		showModal(CategoryModificationModal.name);
	},
	
	createNewOptionCategory() {
		if (!Utils.validateLabel(CategoryLabelInput.text))
			return showAlert(Constant.labelFormatError(CategoryLabelInput.text), "error");
		if (JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsCategories"].hasOwnProperty(CategoryLabelInput.text))
			return showAlert("Le label est déjà utilisé", "error");
		
		JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["optionsCategories"][CategoryLabelInput.text] = {
				"text": CategoryTitleInput.text,
				"backgroundColor": CategoryBackgroundColorInput.text,
        "textColor": CategoryTextColorInput.text,
        "collapsable": CategoryCollapsableSwitch.isSwitchedOn,
        "icon": CategoryIconInput.text
		}
		
		DataFormater.updateOpenedCategory(DataFormater.openedCategoryLabel, JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]);
		DataFormater.loadAllData();
		
		this.closeOptionsCategoryPopup();
	}
}