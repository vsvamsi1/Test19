export default {
	selectedCategory: null,
	
	_createCategory(category_name) {
		JsonObject.contractDefaultOptions[category_name] = structuredClone(Constant.defaultCategoryValues);
		DataFormater.updateCategories();
	},
	
	createCategory(category_name) {
		if (!Utils.validateLabel(category_name))
			return showAlert(Constant.labelFormatError(category_name), "error");
		if (JsonObject.contractDefaultOptions.hasOwnProperty(category_name))
			return showAlert("Une catégorie existe déjà avec ce label", "error");
		this._createCategory(category_name);
		closeModal(CreateCategoryModal.name);
		showAlert("La catégorie a bien été crée", "success");
	},
	
	openCategoryModal() {
		CategorySelect.setSelectedOption("");
		showModal(CreateCategoryModal.name);
	},
	
	_getCategoryId(categoryLabel) {
		for (const currentCategory of GetAllSubcategory.data.data.getAllSubcategoriesOrByPartner) {
			if (currentCategory.label == categoryLabel)
				return currentCategory.id;
		}
		return -1;
	},
	
	openModifyCategoryModal(data) {
		const categoryId = this._getCategoryId(data["label"]);
		if (categoryId == -1)
			showAlert("Impossible de trouver la catégorie dans le backend. Il sera impossible de rajouter des partenaires !", "warning");
		
		this.selectedCategory = data;
		DataFormater.updateOpenedCategory(data["label"], data["values"], categoryId);
		showModal(CategoryModificationModal.name);
	}
}