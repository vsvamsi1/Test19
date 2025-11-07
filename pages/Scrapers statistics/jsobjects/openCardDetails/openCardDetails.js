export default {
	partner: null,
	status: null,
	offers: null,
	numberOfRun: null,
	numberOfSuccess: null,
	
	async openCardDetails (data) {
		this.partner = data.partner;
		this.status = data.status;
		this.offers = data.offers;
		this.numberOfRun = data.numberOfRun;
		this.numberOfSuccess = data.numberOfSuccess;
		showModal(Modal_scraper_history.name);
	}
}