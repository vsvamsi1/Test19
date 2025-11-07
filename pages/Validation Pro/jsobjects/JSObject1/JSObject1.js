export default {
	complet: "Incompleted",
	validation: false,
	subscriptionId : "",
	userId : findUserByEmail.data.data.findUserByEmail.id,

	async runQueries() {
		await GetUser.run();
		await findUserByEmail.run();
		await getIdentityRectoFile.run();
		await getIdentityVersoFile.run();
		await getKBISFile.run();
		await GetAllAdress.run();
		await MySendingBoxAdress.run();
		await getProcedureById.run();
		await NouveauxPartner.run();
		await getUserRecurrentSubscription.run();
	},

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

	disable: () => {
		user_first_name.setDisabled(true)
		user_last_name.setDisabled(true)
		user_email.setDisabled(true)
		user_birthdate.setDisabled(true)
	},

	requiredDocs: {
		contrat_signé: false || (!GetUser.data["0"]["Pièce manquantes"].includes("contrat_signé")),
		identité: false || (!GetUser.data["0"]["Pièce manquantes"].includes("identité")),
		KBIS: false || (!GetUser.data["0"]["Pièce manquantes"].includes("KBIS")),
		new_contract: true,

	},

	getVerifiedDocs: (requiredDocs) => {
		const verifiedDocsList = Object.entries(requiredDocs).filter(([, v]) => v === true)
		const verifiedDocsLabels = verifiedDocsList.map(([k, ]) => k)
		return verifiedDocsLabels.join()
	},

	getUnverifiedDocs: (requiredDocs) => {
		const verifiedDocsList = Object.entries(requiredDocs).filter(([, v]) => v === false)
		const verifiedDocsLabels = verifiedDocsList.map(([k, ]) => k)
		return verifiedDocsLabels.join()
	},

	RequiredDocumentsStatus: {
		Completed: 'Completed',
		Incompleted: 'Incompleted',
		Uncertainty: 'Uncertainty',
	},

	todayDate: () => {
		const todayDate = new Date();
		return dayjs(todayDate).format("YYYY/MM/DD").toString();
	},

}