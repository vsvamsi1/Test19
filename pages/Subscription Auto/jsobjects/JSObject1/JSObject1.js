export default {
	complet: "Incompleted",
	validation: false,
	contrat : GetUser.data["0"]["# de contrat à résilier"],
	ContainerEnregistrer : false,

	ratio: {
		"WEEKLY": 4,
		"EVERY_2_WEEKS": 2,
		"MONTHLY": 1,
		"EVERY_2_MONTHS": 1/2,
		"EVERY_3_MONTHS": 1/3,
		"EVERY_6_MONTHS": 1/6,
		"EVERY_7_MONTHS": 1/7,
		"EVERY_9_MONTHS": 1/9,
		"YEARLY": 1/12,
		"EVERY_2_YEARS": 1/24,
	},
	
	async runQueries() {
		await GetUser.run();
		await GetAllAdress.run();
		await NouveauxPartner.run();
		await MySendingBoxType.run();
		await getAllFamilyMembersByStaff.run();
		await getProcedureDetails.run();
		await getProcedureById.run();
		await getLastAutoRunData.run();
		await MySendingBoxAdress.run();
		await ContractNumberValidation.run();
	},

	disable: () => {
		user_first_name.setDisabled(true)
		user_last_name.setDisabled(true)
		user_email.setDisabled(true)
		user_date_effet1.setDisabled(true)
		user_compagnie_a_resilier.setDisabled(true)
		user_ancien_contrat.setDisabled(true)
		user_birthdate.setDisabled(true)
		user_cotisation.setDisabled(true)
		user_contrat_type.setDisabled(true)
		user_new_partner.setDisabled(true)
		user_property.setDisabled(true)
		user_resiliation_a_faire.setDisabled(true)
		user_new_tarif.setDisabled(true)
		Signe_Checkbox1.setDisabled(true)
		Signe_Button.setDisabled(true)
		Carte_grise_Checkbox1.setDisabled(true)
		Carte_grise_Button.setDisabled(true)
		Carte_grise_File_Picker2.setDisabled(true)
		Permis_de_conduire_Checkbox1.setDisabled(true)
		Permis_de_conduire_Button.setDisabled(true)
		Permis_de_conduire_File_Picker.setDisabled(true)
		Releve_info_Checkbox1.setDisabled(true)
		Releve_info_Button.setDisabled(true)
		Releve_info_File_Picker.setDisabled(true)
		Permis_de_conduire_Checkbox1.setDisabled(true)
		Carte_grise_Checkbox1.setDisabled(true)
		Releve_info_Checkbox1.setDisabled(true)
		Enregistrer.setDisabled(true)
	},

	getrequiredDocs: () => {
		if (GetUser.data["0"]) {
			const 	requiredDocs = {
				contrat_signé: (!GetUser.data["0"]["Pièce manquantes"].includes("contrat_signé")),
				identité: (!GetUser.data["0"]["Pièce manquantes"].includes("identité")),
				carte_grise: (!GetUser.data["0"]["Pièce manquantes"].includes("carte_grise")),
				permis_de_conduire: (!GetUser.data["0"]["Pièce manquantes"].includes("permis_de_conduire")),
				relevé_d_information: (!GetUser.data["0"]["Pièce manquantes"].includes("relevé_d_information")),
			};
			return requiredDocs;
		} else {
			const 	requiredDocs = {
				contrat_signé: false,
				identité: false,
				carte_grise: false,
				permis_de_conduire: false,
				relevé_d_information: false,
			};
			return requiredDocs;
		}
	},

	requiredDocs: {
		contrat_signé: JSObject1.getrequiredDocs.data.contrat_signé,
		identité: JSObject1.getrequiredDocs.data.identité,
		carte_grise: JSObject1.getrequiredDocs.data.carte_grise,
		permis_de_conduire: JSObject1.getrequiredDocs.data.permis_de_conduire,
		relevé_d_information: JSObject1.getrequiredDocs.data.relevé_d_information,
		new_contract: true
	},

	getUnverifiedDocs: (requiredDocs) => {
		const verifiedDocsList = Object.entries(requiredDocs).filter(([, v]) => v === false)
		const verifiedDocsLabels = verifiedDocsList.map(([k, ]) => k)
		return verifiedDocsLabels.join()
	},

	getVerifiedDocs: (requiredDocs) => {
		const verifiedDocsList = Object.entries(requiredDocs).filter(([, v]) => v === true)
		const verifiedDocsLabels = verifiedDocsList.map(([k, ]) => k)
		return verifiedDocsLabels.join()
	},

	RequiredDocumentsStatus: {
		Completed: 'Completed',
		Incompleted: 'Incompleted',
		Uncertainty: 'Uncertainty',
	},

	getSignedContractLink: () => {
		const campaign = user_new_partner.selectedOptionLabel;
	
		const partner = Object.values(NouveauxPartner.data).find(entry => 
        entry["Compagnie"] === user_new_partner.selectedOptionLabel
       );
		const link = partner["Lien Contrat signé"];
				
		navigateTo(link, {}, 'NEW_WINDOW');
	},
	
	resiliationContractNotExist: () => {
		contract_resiliation.setColor("gray");
    contract_resiliation.setLabel('❌ Un contrat à résilier');
		pas_resiliation.setColor("#93c5fd");
		pas_resiliation.setLabel('✅ Pas de résiliation nécessaire');
		user_resiliation_a_faire.setSelectedOption("Non");
		
		user_ancien_contrat.setValue('')
		user_compagnie_a_resilier.setSelectedOption('')
		user_property.setValue(''),
			
		user_date_effet1.setValue(GetUser.data["0"]?.["Date effet du nouveau contrat"] ? moment(GetUser.data["0"]?.["Date effet du nouveau contrat"]) : "")
		user_date_effet2.setValue('')
	},
	
	resiliationContractExist: () => {
		contract_resiliation.setColor("#93c5fd");
		pas_resiliation.setColor("gray");
		pas_resiliation.setLabel('❌ Pas de résiliation nécessaire');
		contract_resiliation.setLabel('✅ Un contrat à résilier');
		
		user_date_effet2.setValue(GetUser.data["0"]?.["Date effet du nouveau contrat"] ? moment(GetUser.data["0"]?.["Date effet du nouveau contrat"]) : "")
		user_date_effet1.setValue('')
		
		const campaign = user_new_partner.selectedOptionLabel;
		
		const partner = Object.values(NouveauxPartner.data).find(entry => 
        entry["Compagnie"] === user_new_partner.selectedOptionLabel
       );
		
		const resiliationIdeel = partner["Résiliation ideel"];
		
		if (resiliationIdeel === "Résiliation Ideel") {
			user_resiliation_a_faire.setSelectedOption("Oui");
			user_compagnie_a_resilier.setDisabled(false);
			user_property.setDisabled(false);
			user_ancien_contrat.setDisabled(false);
			getLastAutoRunData.run();
				MySendingBoxAdress.run();
		} else {
			user_resiliation_a_faire.setSelectedOption("Non");
			user_ancien_contrat.setValue('');
		  user_compagnie_a_resilier.setSelectedOption('');
		  user_property.setValue('');
			user_compagnie_a_resilier.setDisabled(true);
			user_property.setDisabled(true);
			user_ancien_contrat.setDisabled(true);
		}

	},
	
	
	isDateValid: () => {
		const requiredFields = [
			user_date_effet1,
			user_date_effet2
		]
		return requiredFields.some(field => field.formattedDate.length > 0)
	},

	isSouscriptionFormValid: () => {
		const requiredFields = [
			user_first_name,
			user_last_name,
			user_email,
			user_birthdate,
			user_cotisation,
			user_contrat_type,
			user_new_partner,
			user_resiliation_a_faire,
			user_new_tarif,
		]
		return requiredFields.every(field => field.isValid)
	},
}