export default {
	currentStep: getProcedureById.data.data?.getProcedureById.currentStepId,
	state: getProcedureById.data.data?.getProcedureById.currentStepId,
	isProcedureClosed: getProcedureById.data.data?.getProcedureById.endState === "CANCELLATION" || getProcedureById.data.data.getProcedureById.endState === "FAILURE",
	state_map_opti: {
		"0" : "A) Demande Identifiée",
		"1" : "B) Besoins & Infos Collectées",
		"2" : "En Stand-By",
		"3" : "C) Devis Partagé",
		"4" : "D) Souscription Finalisée",
		"5" : "E) Contrat Validé",
	},
	currentOptimizationMappedState: this.state_map_opti[this.currentStep],
	getCurrentStatus: () => {
		let currentStatus = "Ouvert";
		const {endState, currentState} = getProcedureById.data.data?.getProcedureById;

		if (currentState === "IN_PROGRESS") return currentStatus;

		switch (endState) {
			case "SUCCESS":
				currentStatus = "Succès";
				break;
			case "FAILURE":
				currentStatus = "Échec";
				break;
			case "CANCELLATION":
				currentStatus = "Abandon";
				break;
			default:
				break;
		}
		return currentStatus;
	},
	isMoveToDevisPartageDisabled: this.currentStep >= 3 || this.isProcedureClosed,
	isMoveToSouscriptionDisabled:  this.currentStep <= 1 || this.currentStep >= 4 || this.isProcedureClosed,
	standBy: async () => {
		ProcedureState.state = 2;
		await goToStep.run();
		await getProcedureById.run();
	},
	moveToDevisPartage: async () => {
		ProcedureState.state = 3;
		await goToStep.run();
		await getProcedureById.run();
	},
	moveToSouscription: () => {
		const goToPage = {
			"Assurance auto": "Subscription Auto",
			"Assurance 2 roues" : "Subscription Auto",
			"Assurance habitation": "Subscription Housing",
			"GAV": "Subscription Housing",
			"Protection juridique": "Subscription Housing",
			"Assurance emprunteur": "Subscription Loan",
			"Assurance santé & prévoyance": "Subscription Health",
			"Prevoyance": "Subscription Health"
		}
		const subCategory = getProcedureById.data.data?.getProcedureById.recurrentSubscription.subCategory.name;
		navigateTo(
			goToPage[subCategory], 
			appsmith.URL.queryParams,
			"SAME_WINDOW"
		);
	}
}