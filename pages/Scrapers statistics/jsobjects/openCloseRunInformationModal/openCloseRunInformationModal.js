export default {
	wasOpenFromModal: false,
	id: null,
	
	// fromMainTab = true if this modal is openned from the main windows
	openRunInformationModal(id) {
		this.wasOpenFromModal = false;
		this.id = id;
		
		GetPotentialOfferById.run();
		showModal(Modal_run_informations.name);
	},
	
	openRunInformationModalFromModal(id) {
		this.wasOpenFromModal = true;
		this.id = id;
		
		GetPotentialOfferById.run();
		showModal(Modal_run_informations.name);
	},
	
	closeRunInformationModal() {
		if (this.wasOpenFromModal) {
			showModal(Modal_scraper_history.name);
		} else {
			closeModal(Modal_run_informations.name);
		}
	}
}