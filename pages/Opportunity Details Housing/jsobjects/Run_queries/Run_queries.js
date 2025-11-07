export default {
	executeQueriesInSequence: async () => {
		await Promise.all(
			[
				getUserAllHousingsByStaff.run(),
				getLastHousingRunData.run(),
				GetUser.run(),
				getPartnerBySubCategory.run(),
				Sales_List.run(),
				getProcedureById.run(),
				getDocuments.run(),
				getAllFamilyMembersByStaff.run(),
    		getProcedureDetails.run(),
				Nos_Partenaires.run(),
				getPotentialOffersOfLastRun.run()
			]
		)
	
		scraperRelaunch.getScraperResultsGuarantees();
	},
}