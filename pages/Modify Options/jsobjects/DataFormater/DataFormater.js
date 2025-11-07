export default {
	categories: [],
	updateCategories() {
		this.categories = [];
		
		for (const key in JsonObject.contractDefaultOptions) {
			if (key.startsWith('$'))
				continue;
			this.categories.push({
				label: key,
				name: Utils.prettifyLabel(key),
				values: JsonObject.contractDefaultOptions[key]
			});
		}
	},
	
	openedCategoryLabel: "",
	openedCategoryId: -1,
	
	categoryPartnerList: [],
	
	optionsCategoriesListForSelect: [],
	openedOptionsCategories: [],
	saveOptionCategory(modifiedCategory) {
		if (!JsonObject.contractDefaultOptions[this.openedCategoryLabel]["optionsCategories"].hasOwnProperty(modifiedCategory.label))
			return showAlert("Category not found in the JSON", "error");
		const toModify = JsonObject.contractDefaultOptions[this.openedCategoryLabel]["optionsCategories"][modifiedCategory.label];
		
		toModify["text"] = modifiedCategory["text"];
		toModify["backgroundColor"] = modifiedCategory["backgroundColor"];
		toModify["textColor"] = modifiedCategory["textColor"];
		toModify["collapsable"] = modifiedCategory["collapsable"];
		toModify["icon"] = modifiedCategory["icon"];
		
		this.loadAllData();n
		this.updateOpenedCategory(this.openedCategoryLabel, JsonObject.contractDefaultOptions[this.openedCategoryLabel]);
	},

	saveOption(modifiedOption) {
		if (!JsonObject.contractDefaultOptions[this.openedCategoryLabel]["optionsDetails"].hasOwnProperty(modifiedOption.label))
			return showAlert(`Impossible de trouvé le label ${modifiedOption.label} dans la catégorie ${this.openedCategoryLabel}`);
		
		const optionToSave = { ...modifiedOption };
    delete optionToSave.label;
		JsonObject.contractDefaultOptions[this.openedCategoryLabel]["optionsDetails"][modifiedOption.label] = optionToSave;
		
		this.loadAllData();
		this.updateOpenedCategory(this.openedCategoryLabel, JsonObject.contractDefaultOptions[this.openedCategoryLabel]);
	},
	openedOptions: [],
	
	updateOpenedCategory(categoryLabel, categoryValues, categoryId) {
		this.openedCategoryLabel = categoryLabel;
		if (categoryId)
			this.openedCategoryId = categoryId;
		
		this.optionsCategoriesListForSelect = [];
		this.openedOptionsCategories = [];
		this.categoryPartnerList = [];
		this.openedOptions = [];
		
		for (const key in categoryValues.optionsCategories) {
			this.openedOptionsCategories.push({
				label: key,
				name: Utils.prettifyLabel(key),
				
				text: categoryValues.optionsCategories[key]["text"],
				backgroundColor: categoryValues.optionsCategories[key]["backgroundColor"],
				textColor: categoryValues.optionsCategories[key]["textColor"],
				collapsable: categoryValues.optionsCategories[key]["collapsable"],
				icon: categoryValues.optionsCategories[key]["icon"],
			});
			this.optionsCategoriesListForSelect.push({
				"label": categoryValues.optionsCategories[key]["text"],
				"value": key,
			})
		}
		
		for (const key in categoryValues.optionsDetails) {
			this.openedOptions.push({
				label: key,
				...categoryValues.optionsDetails[key]
			});
		}
		
		for (const key in categoryValues.options) {
			this.categoryPartnerList.push({
				"label": key,
				"value": key,
			})
		}
	},
	
	loadAllData() {
		this.updateCategories()
	}
}