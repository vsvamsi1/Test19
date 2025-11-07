export default {
	myVar1: [],
	myVar2: {},
	annuler: "",
	myFun2: function() {
		return {
			dateEffet: Table1.triggeredRow["Date d'effet du nouveau contrat"]
		}
	},
	myFun1: () => {
		const goToPage = {
			"Assurance Auto": "Validation Auto",
			"Assurance 2 roues" : "Validation Auto",
			"Assurance Habitation": "Validation Housing",
			"GAV": "Validation Housing",
			"Protection juridique": "Validation Housing",
			"Assurance Emprunteur": "Validation Loan",
			"Mutuelle Sante": "Validation Health",
			"Prevoyance": "Validation Health",
			"Gaz": "Validation Energy",
			"Electricite & Gaz": "Validation Energy",
			"Electricite": "Validation Energy",
			"Assurance RC Professionelle" : "Validation Pro",
			"Assurance Mutuelle d'Entreprise": "Validation Pro",
			"Assurance Prévoyance Collective": "Validation Pro",
			"Assurance Décennale / DO": "Validation Pro",
			"Assurance Cybersécurité": "Validation Pro",
			"Assurance Véhicules & Flotte Auto": "Validation Pro",
			"Assurance Multirisque Locaux": "Validation Pro",
			"Assurance Autres Risques": "Validation Pro"
		}

		const urlParameters = {
			"ID de l'opportunité":
			currentRow["ID de la démarche"],
		}

		navigateTo(
			goToPage[currentRow["type de contrat"]], 
			urlParameters,
			"NEW_WINDOW")
	},

	myFun3: () => {
		const rowIndex = currentRow["rowIndex"]

		return rowIndex
	}
}