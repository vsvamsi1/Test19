export default {
	selectedPartnerOffersLabel: null,
	selectedPartnerLabel: "",
	
	selectedOfferLabel: "",
	selectedOfferData: null,
	
	_getOfferOfPartnerLabel(partnerLabel) {
		const endList = [];
		if (!JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"].hasOwnProperty(partnerLabel)) {
			showAlert("Partner not found in JSON !", "error");
			return null;
		}
		for (const key in JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][partnerLabel]) {
			endList.push({
				"label": key,
				"value": key
			});
		}
		return endList;
	},
	
	updateSelectedOfferPartner(selectedPartner) {
		this.selectedPartnerOffersLabel = this._getOfferOfPartnerLabel(selectedPartner);
		if (this.selectedPartnerOffersLabel != null)	
			this.selectedPartnerLabel = selectedPartner;
		this.updateChoosenOffer(null);
	},
	
	formatedRatings: [],
	formatRatings(ratings) {
		this.formatedRatings = [];
		for (const ratingKey in ratings) {
			this.formatedRatings.push({
				"label": ratingKey,
				"note": ratings[ratingKey]
			});
		}
	},
	saveRating(newRating) {
		if (!this.selectedOfferData["ratings"].hasOwnProperty(newRating.label))
			return showAlert("Impossible de trouvé le label du rating !");
		this.selectedOfferData["ratings"][newRating.label] = newRating.note;
		this.deepReload();
	},
	
	excludedOptions: [],
	
	isLoadingOffer: false,
	errorWhileLoadingOffer: false,
	noDataInOffer: false,
	
	updateChoosenOffer(selectedOfferLabel) {
		this.selectedOfferData = null;
		this.formatedRatings = [];
		this.excludedOptions = [];
		this.selectedOfferLabel = selectedOfferLabel;
		this.noDataInOffer = false;
		this.errorWhileLoadingOffer = false;
		this.isLoadingOffer = true;
		
		if (selectedOfferLabel != null) {
			if (!JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][this.selectedPartnerLabel].hasOwnProperty(selectedOfferLabel)) {
				showAlert("Offer not found in the JSON !", "error");
				this.errorWhileLoadingOffer = true;
			} else {
				this.selectedOfferData = JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]["options"][this.selectedPartnerLabel][selectedOfferLabel];
				
				if (Object.keys(this.selectedOfferData["values"]).length == 0)
					this.noDataInOffer = true;
				
				this.formatRatings(this.selectedOfferData["ratings"]);
			}
		}
		
		if (!this.errorWhileLoadingOffer && this.selectedOfferData) {
			const presentOptionLabels = Object.keys(this.selectedOfferData["values"]);
			this.excludedOptions = DataFormater.openedOptions.filter(option => {
    		return !presentOptionLabels.includes(option.label);
  		}).map((curr) => ({
				label: curr.label,
				title: curr.title,
			}));
		}
		this.isLoadingOffer = false;
	},
	
	openOfferDataPopup() {
		this.selectedOfferLabel = "";
		this.selectedPartnerLabel = "";
		this.selectedPartnerOffersLabel = [];
		this.selectedOfferLabel = null;
		
		resetWidget("PartnerSelectorRadios");
		resetWidget("SelectOfferRadio");
		
		
		showModal(OfferModificationModal.name);
	},
	
	deepReload() {
		const selectedOfferBackup = this.selectedOfferLabel;
		
		DataFormater.loadAllData();
		DataFormater.updateOpenedCategory(DataFormater.openedCategoryLabel, JsonObject.contractDefaultOptions[DataFormater.openedCategoryLabel]);
		
		if (this.selectedPartnerLabel)
			this.updateSelectedOfferPartner(this.selectedPartnerLabel);
		if (selectedOfferBackup)
			this.updateChoosenOffer(selectedOfferBackup);
	},
	
	resetInformationPaperInput() {
		InformationPaperInput.setValue(this.selectedOfferData["informations_paper"]);
	},
	saveInformationPaper(newInfomationPaperLink) {
		this.selectedOfferData["informations_paper"] = newInfomationPaperLink;
		this.deepReload();
	},
	
	saveModifiedOptions(newOptions) {
		const keys = Object.keys(newOptions);
		for (const key of keys) {
			this.selectedOfferData["values"][key] = newOptions[key];
		}
		
		this.deepReload();
		showAlert("Les données ont bien été sauvegardée", "success");
	}
}