export default {
	myVar1: [],
	myVar2: {},
	ratio: {
			"WEEKLY": 4,
			"MONTHLY": 1,
			"BI_MONTHLY": 0.5,
			"QUARTERLY": 0.3,
			"YEARLY": 0.083,
		},
		//return (price * ratio[periodicity] / 100).toFixed(2);
		//return (218700 * ratio["par_an"] / 100).toFixed(2) ;
	

	
	async goValidationPage ( procedureId, category, mode="NEW_WINDOW") {
		try {
			const goToPage = {
			"assurance_auto": "Validation Auto",
			"assurance_deux_roues" : "Validation Auto",
			"assurance_habitation": "Validation Housing",
			"assurance_protection_juridique": "Validation Housing",
			"assurance_credit": "Validation Loan",
			"assurance_sante_et_prevoyance": "Validation Health",
			"gaz": "Validation Energy",
			"electricite_et_gaz": "Validation Energy",
			"electricite": "Validation Energy",
			"assurance_rc_professionelle" : "Validation Pro",
			"assurance_mutuelle_entreprise": "Validation Pro",
			"assurance_prevoyance_collective": "Validation Pro",
			"assurance_decennale_do": "Validation Pro",
			"assurance_cybersecurite": "Validation Pro",
			"assurance_vehicules_flotte_auto": "Validation Pro",
			"assurance_multirisque_locaux": "Validation Pro",
			"assurance_autres_risques": "Validation Pro"
		}
			
			const urlParameters = {
			"ID de l'opportunité":
			procedureId,
		}
			
			return navigateTo(goToPage[category], urlParameters, mode);
		} catch (error) {
			return showAlert(error.message, "error");
		}
	},
	
	async goContractDetails (userId, email, procedureId, recurrentSubscriptionId, mode="SAME_WINDOW") {
		try {
			const params = { userId, email, procedureId, recurrentSubscriptionId };

			return navigateTo("Contract Details", params, mode);
		} catch (error) {
			return showAlert(error.message, "error");
		}
	},
	
	
	
}