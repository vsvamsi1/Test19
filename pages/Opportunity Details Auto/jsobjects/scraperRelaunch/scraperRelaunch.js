export default {
	scraper: {
		axa: false || checkbox_axa.isChecked,
		ami_trois_f: false || checkbox_ami_trois_f.isChecked,
		flitter: false || checkbox_flitter.isChecked,
		novelia: false || checkbox_novelia.isChecked,
	},
	autoRefreshScraperResults: () => {
		const intervalId = "scraperResultRefreshId";
		const refreshRate = 60 * 1000; //in milliseconds

		if (!AutoRefreshScraperResultSwitch.isSwitchedOn) 
			return clearInterval(intervalId);

		if (AutoRefreshScraperResultSwitch.isSwitchedOn) 
			return setInterval(async () => {
				showAlert("Résultats actualisés");
				await getPotentialOffersOfLastRun.run();
				await resetWidget("ScrapersCopy");
				await Garanties.run();

			}, refreshRate ,intervalId);
	},
	getRunningScraper: (scraper) => {
		const runningScraperList = Object.entries(scraper).filter(([, v]) => v === true)
		const runningScraperLabel = runningScraperList.map(([k, ]) => k)
		return runningScraperLabel
	},
	launch: async () => {
		try{
			await retryScraper.run()

			if (retryScraper.data.errors) throw new Error(retryScraper.data.errors[0].message);

			if (retryScraper.data.data?.searchPotentialOffersAgain) {
				showAlert('Fait !', 'success');
				AutoRefreshScraperResultSwitch.setValue(true);
				this.autoRefreshScraperResults();
				await utils.moveProcedureToSecondStep();
				closeModal(RelanceScraperAuto.name);
				showModal(ScraperLoadingModal.name);
			};
		} catch(error) {
			return showAlert(error.message, 'error');
		}
	}
}